sap.ui.define([
    "./BaseController",
    "sap/ui/model/json/JSONModel",
    "../service/AuthService",
    "../util/Validator"
], function (BaseController, JSONModel, AuthService, Validator) {
    "use strict";

    const FIELDS = ["fullName", "email", "companyName", "password", "confirmPassword"];

    return BaseController.extend("com.omverro.portal.controller.Register", {
        onInit: function () {
            this.setModel(new JSONModel(this._initialData()), "registerView");
            this.getRouter().getRoute("register").attachPatternMatched(this._onRouteMatched, this);
            this.byId("registerPage").addEventDelegate({
                onAfterShow: function () { this.byId("registerFullName").focus(); }
            }, this);
        },

        _initialData: function () {
            const mState = {};
            const mStateText = {};
            FIELDS.forEach(function (f) { mState[f] = "None"; mStateText[f] = ""; });
            return {
                form: { fullName: "", email: "", companyName: "", password: "", confirmPassword: "" },
                state: mState,
                stateText: mStateText,
                rules: this._rules(""),
                showPassword: false,
                busy: false,
                errorMessage: ""
            };
        },

        _rules: function (sPassword) {
            return Validator.PASSWORD_RULES.map(function (oRule) {
                return { text: this.getText(oRule.textKey), met: oRule.test(sPassword || "") };
            }.bind(this));
        },

        _onRouteMatched: function () {
            if (this.getOwnerComponent().getSession()) {
                this.navToStart();
                return;
            }
            this.getModel("registerView").setData(this._initialData());
        },

        onTogglePassword: function () {
            const oModel = this.getModel("registerView");
            oModel.setProperty("/showPassword", !oModel.getProperty("/showPassword"));
        },

        onPasswordLiveChange: function (oEvent) {
            this.getModel("registerView").setProperty("/rules", this._rules(oEvent.getParameter("value")));
        },

        /** Re-check a field once it has shown an error, so the message disappears as soon as it is fixed. */
        onFieldChange: function (oEvent) {
            const sField = oEvent.getSource().data("field");
            const oModel = this.getModel("registerView");
            if (oModel.getProperty("/state/" + sField) === "Error") {
                this._validateField(sField);
            }
            if (sField === "password" && oModel.getProperty("/form/confirmPassword")) {
                this._validateField("confirmPassword");
            }
        },

        _validateField: function (sField) {
            const oModel = this.getModel("registerView");
            const oForm = oModel.getProperty("/form");
            const sErrorKey = sField === "confirmPassword"
                ? Validator.confirmPassword(oForm.confirmPassword, oForm.password)
                : Validator[sField](oForm[sField]);
            this._setFieldError(sField, sErrorKey ? this.getText(sErrorKey) : "");
            return !sErrorKey;
        },

        _setFieldError: function (sField, sMessage) {
            const oModel = this.getModel("registerView");
            oModel.setProperty("/state/" + sField, sMessage ? "Error" : "None");
            oModel.setProperty("/stateText/" + sField, sMessage);
        },

        onCreateAccount: async function () {
            const oModel = this.getModel("registerView");
            if (oModel.getProperty("/busy")) {
                return;
            }
            oModel.setProperty("/errorMessage", "");

            const aInvalid = FIELDS.filter(function (f) { return !this._validateField(f); }.bind(this));
            if (aInvalid.length) {
                const mIds = { fullName: "registerFullName", email: "registerEmail", companyName: "registerCompany",
                    password: "registerPassword", confirmPassword: "registerConfirm" };
                this.byId(mIds[aInvalid[0]]).focus();
                return;
            }

            oModel.setProperty("/busy", true);
            try {
                const oForm = oModel.getProperty("/form");
                await AuthService.register(oForm);
                this.getOwnerComponent().setFlash({ email: oForm.email.trim(), messageKey: "register.success" });
                this.navTo("login", {}, true);
            } catch (oError) {
                // Show server-side field errors next to the matching input
                Object.keys(oError.fieldErrors || {}).forEach(function (sField) {
                    if (FIELDS.indexOf(sField) !== -1) {
                        this._setFieldError(sField, oError.fieldErrors[sField]);
                    }
                }.bind(this));
                oModel.setProperty("/errorMessage", oError.message || this.getText("register.error.generic"));
            } finally {
                oModel.setProperty("/busy", false);
            }
        },

        onGoToLogin: function () {
            this.navTo("login");
        }
    });
});
