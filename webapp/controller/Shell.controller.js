sap.ui.define([
    "./BaseController",
    "sap/ui/core/Fragment",
    "sap/ui/Device",
    "sap/m/MessageToast",
    "../model/NavigationHelper",
    "../service/AuthService",
    "../service/SessionStore"
], function (BaseController, Fragment, Device, MessageToast, NavigationHelper, AuthService, SessionStore) {
    "use strict";

    return BaseController.extend("com.omverro.portal.controller.Shell", {
        onInit: function () {
            this._sWorkspace = null;

            const oToolPage = this.byId("toolPage");
            // Open on large screens (unless the user closed it before), closed on tablets and phones
            const bSaved = SessionStore.getPreference("sideExpanded");
            oToolPage.setSideExpanded(!Device.system.phone && Device.resize.width >= 1024 && bSaved !== false);

            this.getRouter().attachRouteMatched(this._onAnyRouteMatched, this);
        },

        onExit: function () {
            this.getRouter().detachRouteMatched(this._onAnyRouteMatched, this);
        },

        /** Guard for every workspace page: must be logged in and may only open their own workspace. */
        _onAnyRouteMatched: function (oEvent) {
            const sRoute = oEvent.getParameter("name");
            if (sRoute !== "home" && sRoute !== "feature") {
                return;
            }
            const oArgs = oEvent.getParameter("arguments");
            const oComponent = this.getOwnerComponent();

            if (!oComponent.getSession()) {
                this.navTo("login", {}, true);
                return;
            }
            const sAllowed = oComponent.getWorkspaceForSession();
            if (oArgs.workspace !== sAllowed) {
                this.navTo("home", { workspace: sAllowed }, true);
                return;
            }

            if (this._sWorkspace !== sAllowed) {
                this._sWorkspace = sAllowed;
                const oBundle = this.getOwnerComponent().getResourceBundle();
                oComponent.getModel("nav").setData(NavigationHelper.build(sAllowed, oBundle));
                this._refreshUserFromDatabase();
            }

            this._selectNavigationKey(sRoute === "home" ? "home" : oArgs.section + "/" + oArgs.feature, oArgs.section);
        },

        /** Name, company and roles shown in the header always come from PostgreSQL via /users/me. */
        _refreshUserFromDatabase: async function () {
            try {
                const oUser = await AuthService.fetchCurrentUser();
                const oSession = SessionStore.get();
                if (oSession) {
                    oSession.user = Object.assign({}, oSession.user, oUser);
                    this.getOwnerComponent().startSession(oSession);
                }
            } catch {
                // keep the details from the login response
            }
        },

        _selectNavigationKey: function (sKey, sSection) {
            [this.byId("sideNavigationList"), this.byId("sideNavigationFixedList")].filter(Boolean).forEach(function (oList) {
                let oMatch = null;
                oList.getItems().forEach(function (oItem) {
                    if (oItem.getKey() === sKey) {
                        oMatch = oItem;
                    }
                    oItem.getItems().forEach(function (oSub) {
                        if (oSub.getKey() === sKey) {
                            oMatch = oSub;
                            oItem.setExpanded(true); // open the parent section so the sub item is visible
                        }
                    });
                });
                if (oMatch) {
                    oList.setSelectedItem(oMatch);
                } else if (oList.getSelectedItem()) {
                    oList.setSelectedItem(null);
                }
            });
        },

        onNavigationItemSelect: function (oEvent) {
            const oItem = oEvent.getParameter("item");
            const sKey = oItem.getKey();
            if (oItem.getItems && oItem.getItems().length) {
                return; // section header: only expands / collapses
            }
            if (sKey === "home") {
                this.navTo("home", { workspace: this._sWorkspace });
            } else {
                const aParts = sKey.split("/");
                this.navTo("feature", { workspace: this._sWorkspace, section: aParts[0], feature: aParts[1] });
            }
            if (Device.system.phone) {
                this.byId("toolPage").setSideExpanded(false);
            }
        },

        onToggleSideNavigation: function () {
            // The workspace dashboard owns its own ToolPage and side navigation.
            // Find that ToolPage inside the currently displayed Home view.
            const oNavContainer = this.byId("shellNavContainer");
            const oCurrentPage = oNavContainer && oNavContainer.getCurrentPage();
            const aToolPages = oCurrentPage && oCurrentPage.findAggregatedObjects
                ? oCurrentPage.findAggregatedObjects(true, function (oControl) {
                    return oControl.isA && oControl.isA("sap.tnt.ToolPage") &&
                        (oControl.getId().indexOf("buyerToolPage") !== -1 ||
                         oControl.getId().indexOf("vdToolPage") !== -1);
                })
                : [];
            const oWorkspaceToolPage = aToolPages && aToolPages[0];

            if (oWorkspaceToolPage) {
                oWorkspaceToolPage.setSideExpanded(!oWorkspaceToolPage.getSideExpanded());
                return;
            }

            // Fallback to the outer shell navigation if a different page is displayed.
            const oToolPage = this.byId("toolPage");
            if (oToolPage) {
                oToolPage.setSideExpanded(!oToolPage.getSideExpanded());
            }
        },

        onGoHome: function () {
            this.navTo("home", { workspace: this._sWorkspace });
        },

        onOpenUserMenu: function (oEvent) {
            this._openPopover("_pUserMenu", "com.omverro.portal.view.fragment.UserMenu", oEvent.getSource());
        },

        onOpenNotifications: function (oEvent) {
            this._openPopover("_pNotifications", "com.omverro.portal.view.fragment.Notifications", oEvent.getSource());
        },

        _openPopover: function (sCacheKey, sFragment, oOpener) {
            if (!this[sCacheKey]) {
                this[sCacheKey] = Fragment.load({
                    id: this.getView().getId(),
                    name: sFragment,
                    controller: this
                }).then(function (oPopover) {
                    this.getView().addDependent(oPopover);
                    return oPopover;
                }.bind(this));
            }
            this[sCacheKey].then(function (oPopover) {
                if (oPopover.isOpen()) {
                    oPopover.close();
                } else {
                    oPopover.openBy(oOpener);
                }
            });
        },

        onCloseUserMenu: function () {
            this._pUserMenu.then(function (oPopover) { oPopover.close(); });
        },

        onSignOut: function () {
            if (this._pUserMenu) {
                this._pUserMenu.then(function (oPopover) { oPopover.close(); });
            }
            this._sWorkspace = null;
            this.getOwnerComponent().signOut();
            MessageToast.show(this.getText("message.signedOut"));
        }
    });
});
