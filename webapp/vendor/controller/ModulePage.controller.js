sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("com.omverro.portal.vendor.controller.ModulePage", {
        onPrimaryAction: function (oEvent) {
            const sText = oEvent.getSource().getText();
            MessageToast.show(sText + " action is ready for workflow and backend integration.");
        }
    });
});
