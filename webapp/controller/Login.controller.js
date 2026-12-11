sap.ui.define([
    "./BaseController",
    "sap/ui/model/json/JSONModel",
    "../service/AuthService",
    "../service/SessionStore",
    "../util/Validator"
], function (BaseController, JSONModel, AuthService, SessionStore, Validator) {
    "use strict";

    return BaseController.extend("com.omverro.portal.controller.Login", {
        onInit: function () {
            this.setModel(new JSONModel(this._initialData()), "loginView");
            this.getRouter().getRoute("login").attachPatternMatched(this._onRouteMatched, this);
            // Put the cursor in the first empty field once the page is visible
            this.byId("loginPage").addEventDelegate({
                onAfterShow: function () {
                    const bHasEmail = !!this.getModel("loginView").getProperty("/email");
                    this.byId(bHasEmail ? "loginPassword" : "loginEmail").focus();
                }
            }, this);
        },

        _initialData: function () {
            const sRemembered = SessionStore.getRememberedEmail();
            return {
                email: sRemembered,
                password: "",
                rememberEmail: !!sRemembered,
                showPassword: false,
                busy: false,
                errorMessage: "",
                infoMessage: "",
                state: { email: "None", password: "None" },
                stateText: { email: "", password: "" }
            };
        },

        _onRouteMatched: function () {
            // Already signed in -> straight to the workspace
            if (this.getOwnerComponent().getSession()) {
                this.navToStart();
                return;
            }
            const oData = this._initialData();
            const oFlash = this.getOwnerComponent().takeFlash();
            if (oFlash) {
                oData.email = oFlash.email || oData.email;
                oData.infoMessage = oFlash.messageKey ? this.getText(oFlash.messageKey) : "";
            }
            this.getModel("loginView").setData(oData);
        },

        onTogglePassword: function () {
            const oModel = this.getModel("loginView");
            oModel.setProperty("/showPassword", !oModel.getProperty("/showPassword"));
        },

        onFieldChange: function (oEvent) {
            const sField = oEvent.getSource().data("field");
            const oModel = this.getModel("loginView");
            if (oModel.getProperty("/state/" + sField) === "Error") {
                this._validateField(sField);
            }
        },

        _validateField: function (sField) {
            const oModel = this.getModel("loginView");
            const sValue = oModel.getProperty("/" + sField);
            const sErrorKey = sField === "email" ? Validator.email(sValue) : Validator.loginPassword(sValue);
            oModel.setProperty("/state/" + sField, sErrorKey ? "Error" : "None");
            oModel.setProperty("/stateText/" + sField, sErrorKey ? this.getText(sErrorKey) : "");
            return !sErrorKey;
        },

        onSignIn: async function () {
            const oModel = this.getModel("loginView");
            if (oModel.getProperty("/busy")) {
                return;
            }
            oModel.setProperty("/errorMessage", "");
            oModel.setProperty("/infoMessage", "");
            const bEmailOk = this._validateField("email");
            const bPasswordOk = this._validateField("password");
            if (!bEmailOk || !bPasswordOk) {
                this.byId(bEmailOk ? "loginPassword" : "loginEmail").focus();
                return;
            }

            oModel.setProperty("/busy", true);
            try {
                const sEmail = oModel.getProperty("/email").trim();
                const oSession = await AuthService.login(sEmail, oModel.getProperty("/password"));
                const sWorkspace = AuthService.workspaceForRoles(oSession.user.roles);
                if (!sWorkspace) {
                    throw new Error(this.getText("login.error.noRole"));
                }
                SessionStore.setRememberedEmail(oModel.getProperty("/rememberEmail") ? sEmail : "");
                this.getOwnerComponent().startSession(oSession);
                oModel.setProperty("/password", "");
                this.navTo("home", { workspace: sWorkspace }, true);
            } catch (oError) {
                oModel.setProperty("/password", "");
                oModel.setProperty("/errorMessage", oError.message || this.getText("login.error.generic"));
                this.byId("loginPassword").focus();
            } finally {
                oModel.setProperty("/busy", false);
            }
        },

        onGoToRegister: function () {
            this.navTo("register");
        }
    });
});
