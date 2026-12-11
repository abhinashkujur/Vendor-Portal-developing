sap.ui.define([], function () {
    "use strict";

    /**
     * Same rules as the Spring Boot RegisterRequest / LoginRequest.
     * The backend validates again - browser checks are only for a faster, friendlier form.
     */
    const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const NAME = /^[\p{L}][\p{L} .'-]*$/u;
    const COMPANY = /^[\p{L}\p{N}][\p{L}\p{N} &.,()'/-]*$/u;

    const PASSWORD_RULES = [
        { key: "length", textKey: "password.rule.length", test: function (s) { return s.length >= 8 && s.length <= 72; } },
        { key: "upper", textKey: "password.rule.upper", test: function (s) { return /[A-Z]/.test(s); } },
        { key: "lower", textKey: "password.rule.lower", test: function (s) { return /[a-z]/.test(s); } },
        { key: "digit", textKey: "password.rule.digit", test: function (s) { return /\d/.test(s); } },
        { key: "special", textKey: "password.rule.special", test: function (s) { return /[^A-Za-z0-9]/.test(s); } }
    ];

    return {
        PASSWORD_RULES: PASSWORD_RULES,

        /** Returns an i18n key for the first problem, or null when valid. */
        fullName: function (s) {
            const v = (s || "").trim();
            if (!v) { return "validation.fullName.required"; }
            if (v.length > 100) { return "validation.fullName.tooLong"; }
            if (!NAME.test(v)) { return "validation.fullName.invalid"; }
            return null;
        },

        email: function (s) {
            const v = (s || "").trim();
            if (!v) { return "validation.email.required"; }
            if (v.length > 254 || !EMAIL.test(v)) { return "validation.email.invalid"; }
            return null;
        },

        companyName: function (s) {
            const v = (s || "").trim();
            if (!v) { return "validation.companyName.required"; }
            if (v.length > 150) { return "validation.companyName.tooLong"; }
            if (!COMPANY.test(v)) { return "validation.companyName.invalid"; }
            return null;
        },

        password: function (s) {
            const v = s || "";
            if (!v) { return "validation.password.required"; }
            return PASSWORD_RULES.every(function (r) { return r.test(v); }) ? null : "validation.password.weak";
        },

        loginPassword: function (s) {
            return s ? null : "validation.password.required";
        },

        confirmPassword: function (sConfirm, sPassword) {
            if (!sConfirm) { return "validation.confirmPassword.required"; }
            return sConfirm === sPassword ? null : "validation.confirmPassword.mismatch";
        }
    };
});
