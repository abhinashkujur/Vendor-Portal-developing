sap.ui.define([], function () {
    "use strict";

    return {
        /** "Ravi Kumar" -> "RK" */
        initials: function (sName) {
            const aParts = String(sName || "").trim().split(/\s+/).filter(Boolean);
            if (!aParts.length) { return ""; }
            const sFirst = aParts[0].charAt(0);
            const sLast = aParts.length > 1 ? aParts[aParts.length - 1].charAt(0) : "";
            return (sFirst + sLast).toUpperCase();
        },

        firstName: function (sName) {
            return String(sName || "").trim().split(/\s+/)[0] || "";
        },

        /** ["BUYER"] -> "Buyer" */
        roleText: function (aRoles) {
            const sRole = (aRoles || [])[0] || "";
            return sRole ? sRole.charAt(0) + sRole.slice(1).toLowerCase() : "";
        },

        todayText: function () {
            return new Intl.DateTimeFormat(undefined, { weekday: "long", day: "numeric", month: "long", year: "numeric" })
                .format(new Date());
        },

        /** i18n key for the greeting that matches the user's local time. */
        greetingKey: function () {
            const iHour = new Date().getHours();
            if (iHour < 12) { return "home.greeting.morning"; }
            if (iHour < 17) { return "home.greeting.afternoon"; }
            return "home.greeting.evening";
        }
    };
});
