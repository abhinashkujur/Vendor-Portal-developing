sap.ui.define([
    "./BaseController",
    "sap/ui/model/json/JSONModel"
], function (BaseController, JSONModel) {
    "use strict";

    return BaseController.extend("com.omverro.portal.controller.Home", {
        onInit: function () {
            this.setModel(new JSONModel({}), "homeView");
            this.getRouter().getRoute("home").attachPatternMatched(this._updateWelcome, this);
            // Name / company can change after /users/me returns from the database,
            // and the workspace title is set by the shell on the same navigation.
            const oComponent = this.getOwnerComponent();
            this._aBindings = [
                oComponent.getModel("session").bindProperty("/fullName"),
                oComponent.getModel("session").bindProperty("/companyName"),
                oComponent.getModel("nav").bindProperty("/workspaceTitle")
            ];
            this._aBindings.forEach(function (oBinding) {
                oBinding.attachChange(this._updateWelcome, this);
            }.bind(this));
        },

        onExit: function () {
            (this._aBindings || []).forEach(function (oBinding) { oBinding.destroy(); });
        },

        _updateWelcome: function () {
            const oSession = this.getModel("session").getData();
            const sFirstName = this.formatter.firstName(oSession.fullName);
            const sGreeting = this.getText(this.formatter.greetingKey(), [sFirstName]);
            const sWorkspace = this.getModel("nav").getProperty("/workspaceTitle") || "";
            this.getModel("homeView").setData({
                today: this.formatter.todayText(),
                greeting: sFirstName ? sGreeting : this.getText("home.greeting.noName"),
                subline: [oSession.companyName, sWorkspace].filter(Boolean).join("  ·  ")
            });
        },

        onTilePress: function (oEvent) {
            const oFeature = oEvent.getSource().getBindingContext("nav").getObject();
            this.navTo("feature", { workspace: oFeature.workspace, section: oFeature.section, feature: oFeature.feature });
        }
    });
});
