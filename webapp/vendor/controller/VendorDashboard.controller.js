sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/mvc/XMLView",
    "sap/m/MessageToast"
], function (Controller, XMLView, MessageToast) {
    "use strict";

    const MODULE_VIEWS = {
            "purchaseOrders": "com.omverro.portal.vendor.view.pages.PurchaseOrders",
            "acknowledgements": "com.omverro.portal.vendor.view.pages.Acknowledgements",
            "quotations": "com.omverro.portal.vendor.view.pages.Quotations",
            "createASN": "com.omverro.portal.vendor.view.pages.CreateASN",
            "manageASN": "com.omverro.portal.vendor.view.pages.ManageASN",
            "deliveryTracking": "com.omverro.portal.vendor.view.pages.DeliveryTracking",
            "catalogue": "com.omverro.portal.vendor.view.pages.Catalogue",
            "inventory": "com.omverro.portal.vendor.view.pages.Inventory",
            "invoices": "com.omverro.portal.vendor.view.pages.Invoices",
            "payments": "com.omverro.portal.vendor.view.pages.Payments",
            "creditNotes": "com.omverro.portal.vendor.view.pages.CreditNotes",
            "reports": "com.omverro.portal.vendor.view.pages.Reports",
            "support": "com.omverro.portal.vendor.view.pages.Support",
            "settings": "com.omverro.portal.vendor.view.pages.Settings"
    };

    return Controller.extend("com.omverro.portal.vendor.controller.VendorDashboard", {
        onInit: function () {
            const oToolPage = this.byId("vdToolPage");
            if (oToolPage) {
                oToolPage.setSideExpanded(false);
            }

            // Keep the original menu groups collapsed when the workspace opens.
            ["vdNavProcurement", "vdNavDelivery", "vdNavProducts", "vdNavFinance"].forEach((sId) => {
                const oGroup = this.byId(sId);
                if (oGroup) {
                    oGroup.setExpanded(false);
                }
            });
        },

        _registerShellHeaderItems: function () {
            if (this._shellHeaderItemsRegistered) {
                return;
            }

            const oRenderer = window.sap &&
                sap.ushell &&
                sap.ushell.Container &&
                sap.ushell.Container.getRenderer("fiori2");

            if (!oRenderer ||
                typeof oRenderer.addHeaderItem !== "function" ||
                typeof oRenderer.addHeaderEndItem !== "function") {
                return;
            }

            const oController = this;

            try {
                // Place the sidebar menu in the Launchpad header, before the logo.
                oRenderer.addHeaderItem(
                    "sap.ushell.ui.shell.ShellHeadItem",
                    {
                        id: "omvVendorShellMenu",
                        icon: "sap-icon://menu2",
                        tooltip: "Open or close navigation",
                        press: function () {
                            oController.onToggleSidebar();
                        }
                    },
                    true,
                    true
                );

                // Place notifications immediately before the Launchpad profile.
                oRenderer.addHeaderEndItem(
                    "sap.ushell.ui.shell.ShellHeadItem",
                    {
                        id: "omvVendorShellNotifications",
                        icon: "sap-icon://bell",
                        tooltip: "Notifications"
                    },
                    true,
                    true
                );

                this._shellHeaderItemsRegistered = true;
            } catch (oError) {
                // Keep the dashboard usable if the sandbox renderer rejects a custom item.
                if (window.console && console.warn) {
                    console.warn("OMVERRO shell header customization:", oError);
                }
            }
        },

        onAfterRendering: function () {
            this._registerShellHeaderItems();
            if (this._outsideClickHandler) {
                return;
            }

            // this._outsideClickHandler = function (oEvent) {
            //     const oTarget = oEvent.target;
            //     const oSide = this.byId("vdSideNavigation");
            //     const oSideDom = oSide && oSide.getDomRef();
            //     const oShellMenuDom = document.getElementById("omvVendorShellMenu");

            //     // Do not close the sidebar for a click on the shell menu item.
            //     if ((oSideDom && oSideDom.contains(oTarget)) ||
            //         (oShellMenuDom && oShellMenuDom.contains(oTarget))) {
            //         return;
            //     }

            //     this._closeSidebar();
            // }.bind(this);

            // document.addEventListener("click", this._outsideClickHandler, true);

            this._outsideClickHandler = function (oEvent) {
                const oTarget = oEvent.target;

                const oSide = this.byId("vdSideNavigation");
                const oSideDom = oSide && oSide.getDomRef();

                // Ignore clicks on the burger menu button.
                const oMenuButton = oTarget.closest &&
                    oTarget.closest(
                        '[id*="omvVendorShellMenu"], [id*="shellMenuButton"]'
                    );

                // Do not close when clicking inside the sidebar or burger button.
                if (
                    (oSideDom && oSideDom.contains(oTarget)) ||
                    oMenuButton
                ) {
                    return;
                }

                // Close sidebar when clicking anywhere else.
                this._closeSidebar();

            }.bind(this);

            document.addEventListener("click", this._outsideClickHandler, true);

        },

        onExit: function () {
            if (this._outsideClickHandler) {
                document.removeEventListener("click", this._outsideClickHandler, true);
                this._outsideClickHandler = null;
            }
        },

        onToggleSidebar: function () {
            const oToolPage = this.byId("vdToolPage");
            if (oToolPage) {
                oToolPage.setSideExpanded(!oToolPage.getSideExpanded());
            }
        },

        _closeSidebar: function () {
            const oToolPage = this.byId("vdToolPage");
            if (oToolPage && oToolPage.getSideExpanded()) {
                oToolPage.setSideExpanded(false);
            }
        },

        _setPageTitle: function (sTitle) {
            const oCurrentPage = this.byId("vdCurrentPage");
            const oPageBarTitle = this.byId("vdPageBarTitle");
            if (oCurrentPage) {
                oCurrentPage.setText(sTitle);
            }
            if (oPageBarTitle) {
                oPageBarTitle.setText(sTitle === "Home" ? "My Home" : sTitle);
            }
        },

        onNavigationSelect: function (oEvent) {
            const oItem = oEvent.getParameter("item");
            const sKey = oItem && oItem.getKey();

            if (sKey === "dashboard") {
                this._closeSidebar();
                this._setPageTitle("Home");
                this._showDashboard();
                return;
            }

            // Parent navigation groups only expand/collapse.
            if (["procurement", "delivery", "products", "finance"].indexOf(sKey) !== -1) {
                return;
            }

            const sViewName = MODULE_VIEWS[sKey];
            if (sViewName) {
                this._closeSidebar();
                this._setPageTitle(oItem.getText());
                this._showModule(sViewName);
            }
        },

        onDashboardTilePress: function (oEvent) {
            const oSource = oEvent.getSource();
            const sKey = oSource.data("navKey");
            const sTitle = oSource.data("navTitle") || oSource.getText();
            const sViewName = MODULE_VIEWS[sKey];

            if (sViewName) {
                this._closeSidebar();
                this._setPageTitle(sTitle);
                this._showModule(sViewName);
            }
        },

        _showDashboard: function () {
            const oDashboard = this.byId("vdDashboardContent");
            const oHost = this.byId("vdModulePageHost");
            if (oHost) {
                oHost.setVisible(false);
                oHost.destroyItems();
            }
            if (oDashboard) {
                oDashboard.setVisible(true);
            }
        },

        _showModule: function (sViewName) {
            const oDashboard = this.byId("vdDashboardContent");
            const oHost = this.byId("vdModulePageHost");
            if (!oHost) {
                MessageToast.show("The module page container is missing.");
                return;
            }

            if (oDashboard) {
                oDashboard.setVisible(false);
            }
            oHost.setVisible(true);
            oHost.destroyItems();

            XMLView.create({ viewName: sViewName })
                .then(function (oView) {
                    oHost.addItem(oView);
                })
                .catch(function (oError) {
                    oHost.setVisible(false);
                    if (oDashboard) {
                        oDashboard.setVisible(true);
                    }
                    MessageToast.show("Unable to open this page. Check the module view file.");
                    console.error(oError);
                });
        },

        onRecap: function () {
            MessageToast.show("Your workspace recap will appear here.");
        },

        onHomeSettings: function () {
            MessageToast.show("Home settings will be available here.");
        },

        onRefreshDashboard: function () {
            MessageToast.show("Dashboard refreshed.");
        },

        onLogout: function () {
            MessageToast.show("Vendor logout action is ready to be connected to your authentication flow.");
        }
    });
});
