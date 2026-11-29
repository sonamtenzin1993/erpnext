// Copyright (c) 2026, Frappe Technologies Pvt. Ltd. and contributors
// For license information, please see license.txt

frappe.query_reports["Crown Property Revenue Generation"] = {
	filters: [
        {
            fieldname: "plot_status",
            label: __("Plot Status"),
            fieldtype: "Link",
            options: "Plot Status"
        }
    ],

    // =====================================================
    // ONLOAD
    // =====================================================

    onload: function(report) {

        // =================================================
        // APPLY FILTERS FROM URL / NUMBER CARD
        // =================================================

        const url_params = new URLSearchParams(window.location.search);

        const filter_fields = [
            "plot_status"
        ];

        let filters_applied = false;

        filter_fields.forEach(fieldname => {

            const value = url_params.get(fieldname);

            if (value) {

                report.set_filter_value(fieldname, value);

                filters_applied = true;

            }

        });

        // =================================================
        // CUSTOM REPORT REFRESH
        // =================================================

        function refresh_report() {

            frappe.show_progress(
                __("Loading Report"),
                50,
                100,
                __("Fetching Revenue")
            );

            report.refresh();

            frappe.after_ajax(() => {

                frappe.show_progress(
                    __("Loading Report"),
                    100,
                    100,
                    __("Done")
                );

                setTimeout(() => {
                    frappe.hide_progress();
                }, 300);

            });

        }

        // =================================================
        // FILTER CHANGE EVENTS
        // =================================================

        setTimeout(() => {

            const filter_fields = [
                "plot_status"
            ];

            filter_fields.forEach(fieldname => {

                const filter = report.get_filter(fieldname);

                if (filter && filter.$input) {

                    filter.$input.off("change.crown_property");

                    filter.$input.on(
                        "change.crown_property",
                        function() {

                            refresh_report();

                        }
                    );

                }

            });

        }, 500);

        // =================================================
        // INITIAL LOAD
        // =================================================

        // Refresh only when URL filters were applied.
        if (filters_applied) {
            report.refresh();
        }

    }
};
