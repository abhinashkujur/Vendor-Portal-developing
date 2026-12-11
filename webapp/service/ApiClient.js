sap.ui.define([
    "./SessionStore"
], function (SessionStore) {
    "use strict";

    /**
     * Every call to the Spring Boot backend goes through here.
     * - Base URL from manifest.json (sap.ui5/config/apiBaseUrl), default "/api/v1".
     * - Adds "Authorization: Bearer <JWT>" for logged-in calls.
     * - Converts all backend error formats into ApiError(status, message, fieldErrors):
     *     RFC 7807 { "detail": "...", "errors": { "email": "..." } }
     *     { "message": "..." }
     *     { "email": "...", "password": "..." }   (plain @Valid map)
     *     empty body (e.g. 401 from Spring Security)
     */
    let sBaseUrl = "/api/v1";
    let fnOnUnauthorized = null;

    function ApiError(iStatus, sMessage, mFieldErrors) {
        this.name = "ApiError";
        this.status = iStatus;
        this.message = sMessage;
        this.fieldErrors = mFieldErrors || {};
    }
    ApiError.prototype = Object.create(Error.prototype);
    ApiError.prototype.constructor = ApiError;

    const STATUS_TEXT = {
        0: "Cannot reach the server. Please check your connection and try again.",
        400: "Please check the details you entered.",
        401: "Your session has expired. Please sign in again.",
        403: "You do not have permission to do this.",
        404: "This service is not available yet.",
        409: "This record already exists.",
        423: "Your account is temporarily locked. Please try again later.",
        429: "Too many attempts. Please wait a minute and try again."
    };

    async function readBody(oResponse) {
        const sText = await oResponse.text();
        if (!sText) {
            return null;
        }
        try {
            return JSON.parse(sText);
        } catch {
            return null;
        }
    }

    function toApiError(iStatus, oBody) {
        if (oBody && typeof oBody === "object") {
            const mErrors = oBody.errors && typeof oBody.errors === "object" ? oBody.errors : {};
            const sMessage = oBody.detail || oBody.message;
            if (sMessage) {
                return new ApiError(iStatus, sMessage, mErrors);
            }
            const mFlat = {};
            Object.keys(oBody).forEach(function (sKey) {
                if (typeof oBody[sKey] === "string") {
                    mFlat[sKey] = oBody[sKey];
                }
            });
            const aMessages = Object.keys(mFlat).map(function (k) { return mFlat[k]; });
            if (aMessages.length) {
                return new ApiError(iStatus, aMessages[0], mFlat);
            }
        }
        const sFallback = iStatus >= 500
            ? "Something went wrong on the server. Please try again later."
            : (STATUS_TEXT[iStatus] || "The request could not be completed.");
        return new ApiError(iStatus, sFallback, {});
    }

    async function request(sPath, mOptions) {
        const oOpts = mOptions || {};
        const bAuth = oOpts.auth !== false;
        const mHeaders = { "Accept": "application/json" };
        if (oOpts.body !== undefined) {
            mHeaders["Content-Type"] = "application/json";
        }
        const sToken = bAuth ? SessionStore.getToken() : null;
        if (sToken) {
            mHeaders.Authorization = "Bearer " + sToken;
        }

        let oResponse;
        try {
            oResponse = await fetch(sBaseUrl + sPath, {
                method: oOpts.method || "GET",
                headers: mHeaders,
                body: oOpts.body !== undefined ? JSON.stringify(oOpts.body) : undefined,
                credentials: "same-origin"
            });
        } catch {
            throw new ApiError(0, STATUS_TEXT[0], {});
        }

        if (oResponse.status === 401 && sToken && fnOnUnauthorized) {
            fnOnUnauthorized();
        }
        if (!oResponse.ok) {
            throw toApiError(oResponse.status, await readBody(oResponse));
        }
        return oResponse.status === 204 ? null : readBody(oResponse);
    }

    return {
        ApiError: ApiError,

        setBaseUrl: function (sUrl) {
            sBaseUrl = String(sUrl || "").replace(/\/$/, "");
        },

        setUnauthorizedHandler: function (fnHandler) {
            fnOnUnauthorized = fnHandler;
        },

        get: function (sPath, mOptions) {
            return request(sPath, Object.assign({}, mOptions, { method: "GET" }));
        },

        post: function (sPath, oBody, mOptions) {
            return request(sPath, Object.assign({}, mOptions, { method: "POST", body: oBody }));
        },

        put: function (sPath, oBody, mOptions) {
            return request(sPath, Object.assign({}, mOptions, { method: "PUT", body: oBody }));
        },

        del: function (sPath, mOptions) {
            return request(sPath, Object.assign({}, mOptions, { method: "DELETE" }));
        }
    };
});
