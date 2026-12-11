sap.ui.define([
    "sap/ui/util/Storage"
], function (Storage) {
    "use strict";

    /**
     * Keeps the login session in the browser session storage (via the UI5 Storage wrapper):
     * - survives a page refresh, removed when the browser tab is closed;
     * - never kept in local storage (a long-lived token there is easier to steal via XSS);
     * - ignored automatically once the JWT expiry time has passed.
     * Only the remembered email (no secrets) is kept in local storage.
     */
    const oSessionStorage = new Storage(Storage.Type.session, "omverro");
    const oLocalStorage = new Storage(Storage.Type.local, "omverro");
    const SESSION_KEY = "session";
    const REMEMBERED_EMAIL_KEY = "rememberedEmail";

    function read() {
        let oSession = null;
        try {
            oSession = oSessionStorage.get(SESSION_KEY);
        } catch {
            oSession = null; // corrupted entry -> treat as logged out
        }
        if (oSession && oSession.token && oSession.user && oSession.expiresAt > Date.now()) {
            return oSession;
        }
        oSessionStorage.remove(SESSION_KEY);
        return null;
    }

    return {
        get: function () {
            return read();
        },

        getToken: function () {
            const oSession = read();
            return oSession ? oSession.token : null;
        },

        save: function (oSession) {
            oSessionStorage.put(SESSION_KEY, oSession);
        },

        clear: function () {
            oSessionStorage.remove(SESSION_KEY);
        },

        getRememberedEmail: function () {
            return oLocalStorage.get(REMEMBERED_EMAIL_KEY) || "";
        },

        setRememberedEmail: function (sEmail) {
            if (sEmail) {
                oLocalStorage.put(REMEMBERED_EMAIL_KEY, sEmail);
            } else {
                oLocalStorage.remove(REMEMBERED_EMAIL_KEY);
            }
        },

        /** Small UI preferences (e.g. side navigation open/closed). */
        getPreference: function (sKey) {
            return oLocalStorage.get("pref." + sKey);
        },

        setPreference: function (sKey, vValue) {
            oLocalStorage.put("pref." + sKey, vValue);
        }
    };
});
