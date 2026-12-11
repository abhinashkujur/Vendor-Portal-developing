sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent",
    "../util/formatter"
], function (Controller, UIComponent, formatter) {
    "use strict";

    return Controller.extend("com.omverro.portal.controller.BaseController", {
        formatter: formatter,

        getRouter: function () {
            return UIComponent.getRouterFor(this);
        },

        getModel: function (sName) {
            return this.getView().getModel(sName) || this.getOwnerComponent().getModel(sName);
        },

        setModel: function (oModel, sName) {
            return this.getView().setModel(oModel, sName);
        },

        getText: function (sKey, aArgs) {
            return this.getOwnerComponent().getResourceBundle().getText(sKey, aArgs);
        },

        navTo: function (sRoute, oParams, bReplace) {
            this.getRouter().navTo(sRoute, oParams || {}, bReplace);
        },

        /** Sends a logged-in user to their own workspace home, everyone else to login. */
        navToStart: function (bReplace) {
            const sWorkspace = this.getOwnerComponent().getWorkspaceForSession();
            if (sWorkspace) {
                this.navTo("home", { workspace: sWorkspace }, bReplace !== false);
            } else {
                this.navTo("login", {}, bReplace !== false);
            }
        }
    });
});
