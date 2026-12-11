sap.ui.define([
    "./BaseController"
], function (BaseController) {
    "use strict";

    return BaseController.extend("com.omverro.portal.controller.NotFound", {
        onGoToStart: function () {
            this.navToStart(false);
        }
    });
});
