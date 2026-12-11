sap.ui.define([
    "./navigation"
], function (NAVIGATION) {
    "use strict";

    /**
     * Turns model/navigation.js into ready-to-bind data (texts resolved from i18n):
     * - sideItems / fixedItems: side navigation (sections with a single feature become one direct item)
     * - homeSections: tiles grouped by section for the home page
     */
    function featureItem(oBundle, sWorkspace, oSection, oFeature) {
        return {
            key: oSection.key + "/" + oFeature.key,
            workspace: sWorkspace,
            section: oSection.key,
            feature: oFeature.key,
            title: oBundle.getText(oFeature.titleKey),
            description: oBundle.getText(oFeature.descriptionKey),
            icon: oFeature.icon
        };
    }

    function sideEntries(oBundle, sWorkspace, aSections) {
        return aSections.map(function (oSection) {
            const aFeatures = oSection.features.map(featureItem.bind(null, oBundle, sWorkspace, oSection));
            if (aFeatures.length === 1) {
                return Object.assign({}, aFeatures[0], { icon: oSection.icon, items: [], selectable: true });
            }
            return {
                key: oSection.key,
                title: oBundle.getText(oSection.titleKey),
                icon: oSection.icon,
                items: aFeatures,
                selectable: false
            };
        });
    }

    return {
        hasWorkspace: function (sWorkspace) {
            return Object.prototype.hasOwnProperty.call(NAVIGATION, sWorkspace);
        },

        build: function (sWorkspace, oBundle) {
            const oWs = NAVIGATION[sWorkspace];
            const aAll = oWs.sections.concat(oWs.fixedSections);
            return {
                workspace: sWorkspace,
                workspaceTitle: oBundle.getText(oWs.titleKey),
                sideItems: [{ key: "home", title: oBundle.getText("nav.home"), icon: "sap-icon://home", items: [], selectable: true }]
                    .concat(sideEntries(oBundle, sWorkspace, oWs.sections)),
                fixedItems: sideEntries(oBundle, sWorkspace, oWs.fixedSections),
                homeSections: aAll.map(function (oSection) {
                    return {
                        key: oSection.key,
                        title: oBundle.getText(oSection.titleKey),
                        description: oSection.descriptionKey ? oBundle.getText(oSection.descriptionKey) : "",
                        features: oSection.features.map(featureItem.bind(null, oBundle, sWorkspace, oSection))
                    };
                })
            };
        },

        /** Full definition of one feature page, or null if the URL does not exist. */
        findFeature: function (sWorkspace, sSection, sFeature, oBundle) {
            const oWs = NAVIGATION[sWorkspace];
            if (!oWs) { return null; }
            const oSection = oWs.sections.concat(oWs.fixedSections).find(function (s) { return s.key === sSection; });
            const oFeature = oSection && oSection.features.find(function (f) { return f.key === sFeature; });
            if (!oFeature) { return null; }
            return Object.assign(featureItem(oBundle, sWorkspace, oSection, oFeature), {
                sectionTitle: oBundle.getText(oSection.titleKey),
                actionText: oFeature.actionKey ? oBundle.getText(oFeature.actionKey) : "",
                columns: oFeature.columnKeys.map(function (k) { return oBundle.getText(k); })
            });
        }
    };
});
