sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/Device",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel",
    "./model/models",
    "./service/ApiClient",
    "./service/AuthService",
    "./service/SessionStore"
], function (UIComponent, Device, MessageToast, JSONModel, models, ApiClient, AuthService, SessionStore) {
    "use strict";

    return UIComponent.extend("com.omverro.portal.Component", {
        metadata: {
            manifest: "json",
            interfaces: ["sap.ui.core.IAsyncContentCreation"]
        },

        init: function () {
            UIComponent.prototype.init.apply(this, arguments);

            const oConfig = this.getManifestEntry("/sap.ui5/config") || {};
            ApiClient.setBaseUrl(oConfig.apiBaseUrl || "/api/v1");

            this.setModel(models.createDeviceModel(), "device");
            this.setModel(models.createSessionModel(SessionStore.get()), "session");
            // Navigation of the current workspace - filled by the shell after login
            this.setModel(new JSONModel({}), "nav");

            // The backend rejected the token (expired / revoked) -> back to login
            ApiClient.setUnauthorizedHandler(this._onSessionEnded.bind(this, "message.sessionExpired"));
            this._scheduleSessionExpiry();

            // Texts are loaded asynchronously; start routing once they are available
            this.getModel("i18n").getResourceBundle().then(function (oBundle) {
                this._oResourceBundle = oBundle;
                this.getRouter().initialize();
            }.bind(this));
        },

        /** Loaded i18n resource bundle (available before the first view is shown). */
        getResourceBundle: function () {
            return this._oResourceBundle;
        },

        /** Stores a fresh session after login and updates every bound control. */
        startSession: function (oSession) {
            SessionStore.save(oSession);
            this.getModel("session").setData(models.sessionData(oSession));
            this._scheduleSessionExpiry();
        },

        /** Logs out on the server (best effort) and locally, then shows the login page. */
        signOut: function () {
            AuthService.logout();
            this._endSession();
            this.getRouter().navTo("login", {}, true);
        },

        /** One-time message for the next screen, e.g. "Account created" on the login page. */
        setFlash: function (oFlash) {
            this._oFlash = oFlash;
        },

        takeFlash: function () {
            const oFlash = this._oFlash || null;
            this._oFlash = null;
            return oFlash;
        },

        getSession: function () {
            return SessionStore.get();
        },

        /** "buyer" or "vendor", decided by the roles the backend put in the session. */
        getWorkspaceForSession: function () {
            const oSession = SessionStore.get();
            return oSession ? AuthService.workspaceForRoles(oSession.user.roles) : null;
        },

        getContentDensityClass: function () {
            return Device.support.touch ? "sapUiSizeCozy" : "sapUiSizeCompact";
        },

        _endSession: function () {
            clearTimeout(this._iExpiryTimer);
            SessionStore.clear();
            this.getModel("session").setData(models.sessionData(null));
        },

        _onSessionEnded: function (sMessageKey) {
            if (!SessionStore.get() && !this.getModel("session").getProperty("/loggedIn")) {
                return;
            }
            this._endSession();
            MessageToast.show(this.getResourceBundle().getText(sMessageKey));
            this.getRouter().navTo("login", {}, true);
        },

        _scheduleSessionExpiry: function () {
            clearTimeout(this._iExpiryTimer);
            const oSession = SessionStore.get();
            if (!oSession) {
                return;
            }
            const iRemaining = oSession.expiresAt - Date.now();
            // Sign out exactly when the JWT expires (setTimeout is limited to ~24.8 days)
            // eslint-disable-next-line @sap-ux/fiori-tools/sap-timeout-usage
            this._iExpiryTimer = setTimeout(
                this._onSessionEnded.bind(this, "message.sessionExpired"),
                Math.max(0, Math.min(iRemaining, 2147483647))
            );
        },

        exit: function () {
            clearTimeout(this._iExpiryTimer);
        }
    });
});
