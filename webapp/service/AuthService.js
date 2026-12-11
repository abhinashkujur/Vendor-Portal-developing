sap.ui.define([
    "./ApiClient",
    "./SessionStore"
], function (ApiClient, SessionStore) {
    "use strict";

    /**
     * Spring Boot auth API (layered backend, next step):
     *   POST /api/v1/auth/register  { fullName, email, companyName, password, confirmPassword }
     *        -> 201 { id, fullName, email, companyName, status }
     *   POST /api/v1/auth/login     { email, password }
     *        -> 200 { accessToken, tokenType, expiresIn, user: { id, fullName, email, companyName, roles[] } }
     *   GET  /api/v1/users/me       -> 200 { id, fullName, email, companyName, roles[] }   (read from PostgreSQL)
     *   POST /api/v1/auth/logout    -> 204
     */

    function decodeJwtPayload(sToken) {
        try {
            const sPart = sToken.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
            const sPadded = sPart + "===".slice((sPart.length + 3) % 4);
            const sJson = decodeURIComponent(Array.prototype.map.call(window.atob(sPadded), function (c) {
                return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
            }).join(""));
            return JSON.parse(sJson);
        } catch {
            return null;
        }
    }

    function normalizeUser(oUser, oClaims) {
        const aRoles = (oUser && oUser.roles) || ((oClaims && oClaims.authorities) || [])
            .filter(function (s) { return s.indexOf("ROLE_") === 0; })
            .map(function (s) { return s.substring(5); });
        return {
            id: oUser && oUser.id,
            fullName: (oUser && oUser.fullName) || (oClaims && oClaims.name) || "",
            email: (oUser && oUser.email) || (oClaims && (oClaims.email || oClaims.sub)) || "",
            companyName: (oUser && oUser.companyName) || "",
            roles: aRoles.map(function (r) { return String(r).replace(/^ROLE_/, "").toUpperCase(); })
        };
    }

    return {
        register: function (oForm) {
            return ApiClient.post("/auth/register", {
                fullName: oForm.fullName.trim(),
                email: oForm.email.trim(),
                companyName: oForm.companyName.trim(),
                password: oForm.password,
                confirmPassword: oForm.confirmPassword
            }, { auth: false });
        },

        /** Returns the new session { token, expiresAt, user }. */
        login: async function (sEmail, sPassword) {
            let oData;
            try {
                oData = await ApiClient.post("/auth/login", { email: sEmail.trim(), password: sPassword }, { auth: false });
            } catch (oError) {
                if (oError.status === 401 && !oError.fieldErrors.email) {
                    throw new ApiClient.ApiError(401, "Incorrect email or password.", {});
                }
                throw oError;
            }

            const sToken = oData && oData.accessToken;
            const oClaims = sToken && decodeJwtPayload(sToken);
            if (!oClaims) {
                throw new ApiClient.ApiError(500, "Sign-in failed: the server returned an invalid token.", {});
            }
            const iExpiresAt = oClaims.exp ? oClaims.exp * 1000 : Date.now() + (oData.expiresIn || 900) * 1000;
            const oSession = { token: sToken, expiresAt: iExpiresAt, user: normalizeUser(oData.user, oClaims) };

            // Name and company come from the database; fetch them if the login response did not include them
            if (!oData.user) {
                SessionStore.save(oSession);
                try {
                    oSession.user = normalizeUser(await ApiClient.get("/users/me"), oClaims);
                } catch {
                    // keep the token-based user; the header falls back to the email
                }
            }
            return oSession;
        },

        /** Current user from the database (fresh name, company, roles). */
        fetchCurrentUser: async function () {
            return normalizeUser(await ApiClient.get("/users/me"), null);
        },

        logout: function () {
            // Stateless JWT: discarding it locally is enough; the call lets the server audit / revoke.
            if (SessionStore.getToken()) {
                ApiClient.post("/auth/logout", undefined).catch(function () { /* ignore */ });
            }
        },

        /** This build is Buyer-only: Vendor/Admin-only accounts are not admitted. */
        workspaceForRoles: function (aRoles) {
            const aR = (aRoles || []).map(function (r) {
                return String(r).replace(/^ROLE_/, "").toUpperCase();
            });
            return aR.indexOf("BUYER") !== -1 ? "buyer" : null;
        }
    };
});
