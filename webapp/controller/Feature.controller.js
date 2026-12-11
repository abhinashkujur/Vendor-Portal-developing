sap.ui.define([
    "./BaseController",
    "sap/ui/model/json/JSONModel",
    "sap/m/Column",
    "sap/m/Text",
    "../model/NavigationHelper"
], function (BaseController, JSONModel, Column, Text, NavigationHelper) {
    "use strict";

    /**
     * One page per feature (sub topic). Title, description, primary action and table columns come from
     * model/navigation.js. When a module is built, give it its own view and route, or load its data here.
     */
    return BaseController.extend("com.omverro.portal.controller.Feature", {
        onInit: function () {
            this.setModel(new JSONModel({}), "featureView");
            this.getRouter().getRoute("feature").attachPatternMatched(this._onRouteMatched, this);
        },

        _onRouteMatched: function (oEvent) {
            const oArgs = oEvent.getParameter("arguments");
            if (!this.getOwnerComponent().getSession()) {
                return; // the shell redirects to the login page
            }
            const oBundle = this.getOwnerComponent().getResourceBundle();
            const oFeature = NavigationHelper.findFeature(oArgs.workspace, oArgs.section, oArgs.feature, oBundle);
            if (!oFeature) {
                this.getRouter().getTargets().display("notFound");
                return;
            }
            this.getModel("featureView").setData(oFeature);
            this._buildColumns(oFeature.columns);
            this.byId("featurePage").setHeaderExpanded(true);
        },

        _buildColumns: function (aColumns) {
            const oTable = this.byId("featureTable");
            oTable.destroyColumns();
            aColumns.forEach(function (sHeader, i) {
                // first two columns always visible, the rest move into a pop-in on small screens
                let sMinScreenWidth = "";
                if (i >= 4) {
                    sMinScreenWidth = "Desktop";
                } else if (i >= 2) {
                    sMinScreenWidth = "Tablet";
                }
                oTable.addColumn(new Column({
                    header: new Text({ text: sHeader, wrapping: false }),
                    minScreenWidth: sMinScreenWidth,
                    demandPopin: i >= 2
                }));
            });
        },

        onNavHome: function () {
            this.navTo("home", { workspace: this.getModel("featureView").getProperty("/workspace") });
        }
    });
});
