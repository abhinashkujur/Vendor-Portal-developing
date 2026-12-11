sap.ui.define([
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/BindingMode",
    "sap/ui/Device"
], function (JSONModel, BindingMode, Device) {
    "use strict";

    return {
        createDeviceModel: function () {
            const oModel = new JSONModel(Device);
            oModel.setDefaultBindingMode(BindingMode.OneWay);
            return oModel;
        },

        /** Read-only view of the logged-in user for header, avatar and greetings. */
        createSessionModel: function (oSession) {
            const oModel = new JSONModel(this.sessionData(oSession));
            oModel.setDefaultBindingMode(BindingMode.OneWay);
            return oModel;
        },

        sessionData: function (oSession) {
            const oUser = (oSession && oSession.user) || {};
            return {
                loggedIn: !!oSession,
                fullName: oUser.fullName || "",
                email: oUser.email || "",
                companyName: oUser.companyName || "",
                roles: oUser.roles || []
            };
        }
    };
});
