sap.ui.define([], function () {
    "use strict";

    /**
     * Navigation structure of the OMVERRO portal: workspace -> section (main topic) -> feature (sub topic).
     * Drives the side navigation, the home page tiles, the breadcrumbs and the feature pages,
     * so a new screen only has to be added here (plus its texts in i18n.properties).
     *
     * URL of a feature: #/{workspace}/{section}/{feature}, e.g. #/buyer/requisitions/create
     */
    return {
        "buyer": {
            "titleKey": "workspace.buyer",
            "roles": [
                "BUYER",
                "ADMIN"
            ],
            "sections": [
                {
                    "key": "sourcing",
                    "titleKey": "nav.buyer.sourcing.title",
                    "icon": "sap-icon://compare",
                    "features": [
                        {
                            "key": "rfq",
                            "titleKey": "nav.buyer.sourcing.rfq.title",
                            "descriptionKey": "nav.buyer.sourcing.rfq.description",
                            "icon": "sap-icon://document-text",
                            "columnKeys": [
                                "column.rfq_no",
                                "column.title",
                                "column.closing_date",
                                "column.quotations",
                                "column.status"
                            ],
                            "actionKey": "nav.buyer.sourcing.rfq.action"
                        },
                        {
                            "key": "auctions",
                            "titleKey": "nav.buyer.sourcing.auctions.title",
                            "descriptionKey": "nav.buyer.sourcing.auctions.description",
                            "icon": "sap-icon://competitor",
                            "columnKeys": [
                                "column.event_id",
                                "column.event_name",
                                "column.type",
                                "column.start_date",
                                "column.status"
                            ],
                            "actionKey": "nav.buyer.sourcing.auctions.action"
                        }
                    ],
                    "descriptionKey": "nav.buyer.sourcing.description"
                },
                {
                    "key": "requisitions",
                    "titleKey": "nav.buyer.requisitions.title",
                    "icon": "sap-icon://request",
                    "features": [
                        {
                            "key": "create",
                            "titleKey": "nav.buyer.requisitions.create.title",
                            "descriptionKey": "nav.buyer.requisitions.create.description",
                            "icon": "sap-icon://add-document",
                            "columnKeys": [
                                "column.pr_no",
                                "column.description",
                                "column.required_by",
                                "column.estimated_value",
                                "column.status"
                            ],
                            "actionKey": "nav.buyer.requisitions.create.action"
                        },
                        {
                            "key": "manage",
                            "titleKey": "nav.buyer.requisitions.manage.title",
                            "descriptionKey": "nav.buyer.requisitions.manage.description",
                            "icon": "sap-icon://approvals",
                            "columnKeys": [
                                "column.pr_no",
                                "column.requested_by",
                                "column.department",
                                "column.value",
                                "column.submitted_on",
                                "column.status"
                            ]
                        },
                        {
                            "key": "track",
                            "titleKey": "nav.buyer.requisitions.track.title",
                            "descriptionKey": "nav.buyer.requisitions.track.description",
                            "icon": "sap-icon://process",
                            "columnKeys": [
                                "column.pr_no",
                                "column.description",
                                "column.current_step",
                                "column.linked_po",
                                "column.last_updated",
                                "column.status"
                            ]
                        }
                    ],
                    "descriptionKey": "nav.buyer.requisitions.description"
                },
                {
                    "key": "orders",
                    "titleKey": "nav.buyer.orders.title",
                    "icon": "sap-icon://cart",
                    "features": [
                        {
                            "key": "create",
                            "titleKey": "nav.buyer.orders.create.title",
                            "descriptionKey": "nav.buyer.orders.create.description",
                            "icon": "sap-icon://cart-4",
                            "columnKeys": [
                                "column.po_no",
                                "column.supplier",
                                "column.order_date",
                                "column.value",
                                "column.status"
                            ],
                            "actionKey": "nav.buyer.orders.create.action"
                        },
                        {
                            "key": "manage",
                            "titleKey": "nav.buyer.orders.manage.title",
                            "descriptionKey": "nav.buyer.orders.manage.description",
                            "icon": "sap-icon://sales-order",
                            "columnKeys": [
                                "column.po_no",
                                "column.supplier",
                                "column.order_date",
                                "column.value",
                                "column.acknowledgement",
                                "column.status"
                            ]
                        },
                        {
                            "key": "track",
                            "titleKey": "nav.buyer.orders.track.title",
                            "descriptionKey": "nav.buyer.orders.track.description",
                            "icon": "sap-icon://inspection",
                            "columnKeys": [
                                "column.po_no",
                                "column.supplier",
                                "column.delivery_date",
                                "column.delivered",
                                "column.invoiced",
                                "column.status"
                            ]
                        }
                    ],
                    "descriptionKey": "nav.buyer.orders.description"
                },
                {
                    "key": "receiving",
                    "titleKey": "nav.buyer.receiving.title",
                    "icon": "sap-icon://shipping-status",
                    "features": [
                        {
                            "key": "asn",
                            "titleKey": "nav.buyer.receiving.asn.title",
                            "descriptionKey": "nav.buyer.receiving.asn.description",
                            "icon": "sap-icon://shipping-status",
                            "columnKeys": [
                                "column.asn_no",
                                "column.po_no",
                                "column.supplier",
                                "column.ship_date",
                                "column.expected_arrival",
                                "column.status"
                            ]
                        }
                    ],
                    "descriptionKey": "nav.buyer.receiving.description"
                },
                {
                    "key": "suppliers",
                    "titleKey": "nav.buyer.suppliers.title",
                    "icon": "sap-icon://supplier",
                    "features": [
                        {
                            "key": "onboarding",
                            "titleKey": "nav.buyer.suppliers.onboarding.title",
                            "descriptionKey": "nav.buyer.suppliers.onboarding.description",
                            "icon": "sap-icon://add-employee",
                            "columnKeys": [
                                "column.vendor",
                                "column.email",
                                "column.gstin",
                                "column.invited_on",
                                "column.status"
                            ],
                            "actionKey": "nav.buyer.suppliers.onboarding.action"
                        },
                        {
                            "key": "directory",
                            "titleKey": "nav.buyer.suppliers.directory.title",
                            "descriptionKey": "nav.buyer.suppliers.directory.description",
                            "icon": "sap-icon://address-book",
                            "columnKeys": [
                                "column.supplier",
                                "column.gstin",
                                "column.city",
                                "column.category",
                                "column.status"
                            ]
                        },
                        {
                            "key": "inquiries",
                            "titleKey": "nav.buyer.suppliers.inquiries.title",
                            "descriptionKey": "nav.buyer.suppliers.inquiries.description",
                            "icon": "sap-icon://discussion-2",
                            "columnKeys": [
                                "column.inquiry_no",
                                "column.supplier",
                                "column.subject",
                                "column.raised_on",
                                "column.status"
                            ]
                        }
                    ],
                    "descriptionKey": "nav.buyer.suppliers.description"
                },
                {
                    "key": "finance",
                    "titleKey": "nav.buyer.finance.title",
                    "icon": "sap-icon://money-bills",
                    "features": [
                        {
                            "key": "invoices",
                            "titleKey": "nav.buyer.finance.invoices.title",
                            "descriptionKey": "nav.buyer.finance.invoices.description",
                            "icon": "sap-icon://receipt",
                            "columnKeys": [
                                "column.invoice_no",
                                "column.supplier",
                                "column.po_no",
                                "column.invoice_date",
                                "column.amount",
                                "column.status"
                            ]
                        },
                        {
                            "key": "credit-notes",
                            "titleKey": "nav.buyer.finance.credit_notes.title",
                            "descriptionKey": "nav.buyer.finance.credit_notes.description",
                            "icon": "sap-icon://credit-card",
                            "columnKeys": [
                                "column.credit_note_no",
                                "column.supplier",
                                "column.invoice_no",
                                "column.amount",
                                "column.status"
                            ]
                        },
                        {
                            "key": "budgets",
                            "titleKey": "nav.buyer.finance.budgets.title",
                            "descriptionKey": "nav.buyer.finance.budgets.description",
                            "icon": "sap-icon://lead",
                            "columnKeys": [
                                "column.cost_center",
                                "column.fiscal_year",
                                "column.allocated",
                                "column.consumed",
                                "column.available"
                            ]
                        },
                        {
                            "key": "petty-cash",
                            "titleKey": "nav.buyer.finance.petty_cash.title",
                            "descriptionKey": "nav.buyer.finance.petty_cash.description",
                            "icon": "sap-icon://wallet",
                            "columnKeys": [
                                "column.request_no",
                                "column.employee",
                                "column.purpose",
                                "column.amount",
                                "column.status"
                            ],
                            "actionKey": "nav.buyer.finance.petty_cash.action"
                        }
                    ],
                    "descriptionKey": "nav.buyer.finance.description"
                },
                {
                    "key": "data",
                    "titleKey": "nav.buyer.data.title",
                    "icon": "sap-icon://database",
                    "features": [
                        {
                            "key": "assets",
                            "titleKey": "nav.buyer.data.assets.title",
                            "descriptionKey": "nav.buyer.data.assets.description",
                            "icon": "sap-icon://product",
                            "columnKeys": [
                                "column.asset_no",
                                "column.description",
                                "column.asset_class",
                                "column.location",
                                "column.status"
                            ]
                        },
                        {
                            "key": "bulk-processing",
                            "titleKey": "nav.buyer.data.bulk_processing.title",
                            "descriptionKey": "nav.buyer.data.bulk_processing.description",
                            "icon": "sap-icon://upload",
                            "columnKeys": [
                                "column.job_id",
                                "column.file_name",
                                "column.type",
                                "column.uploaded_on",
                                "column.records",
                                "column.status"
                            ],
                            "actionKey": "nav.buyer.data.bulk_processing.action"
                        }
                    ],
                    "descriptionKey": "nav.buyer.data.description"
                },
                {
                    "key": "analytics",
                    "titleKey": "nav.buyer.analytics.title",
                    "icon": "sap-icon://business-objects-experience",
                    "features": [
                        {
                            "key": "reports",
                            "titleKey": "nav.buyer.analytics.reports.title",
                            "descriptionKey": "nav.buyer.analytics.reports.description",
                            "icon": "sap-icon://business-objects-experience",
                            "columnKeys": [
                                "column.report",
                                "column.category",
                                "column.last_run",
                                "column.owner"
                            ]
                        }
                    ],
                    "descriptionKey": "nav.buyer.analytics.description"
                }
            ],
            "fixedSections": []
        },
        "vendor": {
            "titleKey": "workspace.vendor",
            "roles": [
                "VENDOR"
            ],
            "sections": [
                {
                    "key": "sourcing",
                    "titleKey": "nav.vendor.sourcing.title",
                    "icon": "sap-icon://compare",
                    "features": [
                        {
                            "key": "quotations",
                            "titleKey": "nav.vendor.sourcing.quotations.title",
                            "descriptionKey": "nav.vendor.sourcing.quotations.description",
                            "icon": "sap-icon://document-text",
                            "columnKeys": [
                                "column.rfq_no",
                                "column.buyer",
                                "column.closing_date",
                                "column.quoted_value",
                                "column.status"
                            ]
                        }
                    ],
                    "descriptionKey": "nav.vendor.sourcing.description"
                },
                {
                    "key": "orders",
                    "titleKey": "nav.vendor.orders.title",
                    "icon": "sap-icon://cart",
                    "features": [
                        {
                            "key": "purchase-orders",
                            "titleKey": "nav.vendor.orders.purchase_orders.title",
                            "descriptionKey": "nav.vendor.orders.purchase_orders.description",
                            "icon": "sap-icon://sales-order",
                            "columnKeys": [
                                "column.po_no",
                                "column.buyer",
                                "column.order_date",
                                "column.value",
                                "column.status"
                            ]
                        },
                        {
                            "key": "acknowledgements",
                            "titleKey": "nav.vendor.orders.acknowledgements.title",
                            "descriptionKey": "nav.vendor.orders.acknowledgements.description",
                            "icon": "sap-icon://accept",
                            "columnKeys": [
                                "column.po_no",
                                "column.buyer",
                                "column.received_on",
                                "column.respond_by",
                                "column.status"
                            ]
                        }
                    ],
                    "descriptionKey": "nav.vendor.orders.description"
                },
                {
                    "key": "deliveries",
                    "titleKey": "nav.vendor.deliveries.title",
                    "icon": "sap-icon://shipping-status",
                    "features": [
                        {
                            "key": "create-asn",
                            "titleKey": "nav.vendor.deliveries.create_asn.title",
                            "descriptionKey": "nav.vendor.deliveries.create_asn.description",
                            "icon": "sap-icon://add-product",
                            "columnKeys": [
                                "column.asn_no",
                                "column.po_no",
                                "column.ship_date",
                                "column.carrier",
                                "column.status"
                            ],
                            "actionKey": "nav.vendor.deliveries.create_asn.action"
                        },
                        {
                            "key": "manage-asn",
                            "titleKey": "nav.vendor.deliveries.manage_asn.title",
                            "descriptionKey": "nav.vendor.deliveries.manage_asn.description",
                            "icon": "sap-icon://shipping-status",
                            "columnKeys": [
                                "column.asn_no",
                                "column.po_no",
                                "column.ship_date",
                                "column.expected_arrival",
                                "column.status"
                            ]
                        },
                        {
                            "key": "tracking",
                            "titleKey": "nav.vendor.deliveries.tracking.title",
                            "descriptionKey": "nav.vendor.deliveries.tracking.description",
                            "icon": "sap-icon://map-2",
                            "columnKeys": [
                                "column.delivery_no",
                                "column.po_no",
                                "column.dispatched_on",
                                "column.location",
                                "column.status"
                            ]
                        }
                    ],
                    "descriptionKey": "nav.vendor.deliveries.description"
                },
                {
                    "key": "products",
                    "titleKey": "nav.vendor.products.title",
                    "icon": "sap-icon://product",
                    "features": [
                        {
                            "key": "catalogue",
                            "titleKey": "nav.vendor.products.catalogue.title",
                            "descriptionKey": "nav.vendor.products.catalogue.description",
                            "icon": "sap-icon://course-book",
                            "columnKeys": [
                                "column.product_code",
                                "column.name",
                                "column.unit",
                                "column.price",
                                "column.status"
                            ],
                            "actionKey": "nav.vendor.products.catalogue.action"
                        },
                        {
                            "key": "inventory",
                            "titleKey": "nav.vendor.products.inventory.title",
                            "descriptionKey": "nav.vendor.products.inventory.description",
                            "icon": "sap-icon://inventory",
                            "columnKeys": [
                                "column.product_code",
                                "column.name",
                                "column.available_qty",
                                "column.reserved_qty",
                                "column.updated_on"
                            ]
                        }
                    ],
                    "descriptionKey": "nav.vendor.products.description"
                },
                {
                    "key": "finance",
                    "titleKey": "nav.vendor.finance.title",
                    "icon": "sap-icon://money-bills",
                    "features": [
                        {
                            "key": "invoices",
                            "titleKey": "nav.vendor.finance.invoices.title",
                            "descriptionKey": "nav.vendor.finance.invoices.description",
                            "icon": "sap-icon://receipt",
                            "columnKeys": [
                                "column.invoice_no",
                                "column.po_no",
                                "column.invoice_date",
                                "column.amount",
                                "column.status"
                            ],
                            "actionKey": "nav.vendor.finance.invoices.action"
                        },
                        {
                            "key": "payments",
                            "titleKey": "nav.vendor.finance.payments.title",
                            "descriptionKey": "nav.vendor.finance.payments.description",
                            "icon": "sap-icon://payment-approval",
                            "columnKeys": [
                                "column.payment_ref",
                                "column.invoice_no",
                                "column.paid_on",
                                "column.amount",
                                "column.status"
                            ]
                        },
                        {
                            "key": "credit-notes",
                            "titleKey": "nav.vendor.finance.credit_notes.title",
                            "descriptionKey": "nav.vendor.finance.credit_notes.description",
                            "icon": "sap-icon://credit-card",
                            "columnKeys": [
                                "column.credit_note_no",
                                "column.invoice_no",
                                "column.issued_on",
                                "column.amount",
                                "column.status"
                            ]
                        }
                    ],
                    "descriptionKey": "nav.vendor.finance.description"
                },
                {
                    "key": "analytics",
                    "titleKey": "nav.vendor.analytics.title",
                    "icon": "sap-icon://business-objects-experience",
                    "features": [
                        {
                            "key": "reports",
                            "titleKey": "nav.vendor.analytics.reports.title",
                            "descriptionKey": "nav.vendor.analytics.reports.description",
                            "icon": "sap-icon://business-objects-experience",
                            "columnKeys": [
                                "column.report",
                                "column.category",
                                "column.last_run"
                            ]
                        }
                    ],
                    "descriptionKey": "nav.vendor.analytics.description"
                }
            ],
            "fixedSections": [
                {
                    "key": "account",
                    "titleKey": "nav.vendor.account.title",
                    "icon": "sap-icon://action-settings",
                    "features": [
                        {
                            "key": "support",
                            "titleKey": "nav.vendor.account.support.title",
                            "descriptionKey": "nav.vendor.account.support.description",
                            "icon": "sap-icon://sys-help",
                            "columnKeys": [
                                "column.ticket_no",
                                "column.subject",
                                "column.raised_on",
                                "column.status"
                            ]
                        },
                        {
                            "key": "settings",
                            "titleKey": "nav.vendor.account.settings.title",
                            "descriptionKey": "nav.vendor.account.settings.description",
                            "icon": "sap-icon://action-settings",
                            "columnKeys": [
                                "column.setting",
                                "column.value",
                                "column.updated_on"
                            ]
                        }
                    ]
                }
            ]
        }
    };
});
