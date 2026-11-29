# Copyright (c) 2026, Frappe Technologies Pvt. Ltd. and contributors
# For license information, please see license.txt

import frappe


def execute(filters=None):
    filters = filters or {}
    columns = get_columns()
    data = get_data(filters)

    return columns, data


def get_columns():
    return [
        {
            "label": "Thram No",
            "fieldname": "thram_no",
            "fieldtype": "Data",
            "width": 130
        },
        {
			"label": "View Detail",
			"fieldname": "name",
			"fieldtype": "Link",
			"options": "Crown  Property Registration",
			"width": 130
		},
        {
            "label": "Plot ID",
            "fieldname": "plot_id",
            "fieldtype": "Data",
            "width": 150
        },
        {
            "label": "Owner Name",
            "fieldname": "owner_name",
            "fieldtype": "Data",
            "width": 200
        },
        {
            "label": "Dzongkhag",
            "fieldname": "dzongkhag",
            "fieldtype": "Data",
            "width": 150
        },
        {
            "label": "Gewog/Thromde",
            "fieldname": "gewog_or_thromde",
            "fieldtype": "Data",
            "width": 150
        },
        {
            "label": "Area",
            "fieldname": "area",
            "fieldtype": "Float",
            "width": 120
        },
        {
            "label": "Area Unit",
            "fieldname": "area_unit",
            "fieldtype": "Data",
            "width": 100
        },
        {
            "label": "Ownership Type",
            "fieldname": "ownership_type",
            "fieldtype": "Data",
            "width": 150
        },
        {
            "label": "Land Type/Precinct",
            "fieldname": "land_type_or_pricient",
            "fieldtype": "Data",
            "width": 180
        },
        {
            "label": "Plot Category",
            "fieldname": "plot_category",
            "fieldtype": "Data",
            "width": 150
        },
        {
            "label": "Location Type",
            "fieldname": "location_type",
            "fieldtype": "Data",
            "width": 150
        },
        {
            "label": "Plot History",
            "fieldname": "plot_history",
            "fieldtype": "Data",
            "width": 200
        },
        {
            "label": "Count Value",
            "fieldname": "count_value",
            "fieldtype": "Int",
            "hidden": 1
        }
    ]


def get_data(filters):
    conditions = []
    values = {}

    # Dzongkhag
    if filters.get("dzongkhag"):
        conditions.append("cp.dzongkhag = %(dzongkhag)s")
        values["dzongkhag"] = filters.get("dzongkhag")

    # Gewog / Thromde
    if filters.get("gewog_or_thromde"):
        conditions.append(
            "cp.gewog_or_thromde = %(gewog_or_thromde)s"
        )
        values["gewog_or_thromde"] = filters.get(
            "gewog_or_thromde"
        )

    # Ownership Type
    if filters.get("ownership_type"):
        conditions.append(
            "cp.ownership_type = %(ownership_type)s"
        )
        values["ownership_type"] = filters.get(
            "ownership_type"
        )

    # Plot Category
    if filters.get("plot_category"):
        conditions.append(
            "cp.plot_category = %(plot_category)s"
        )
        values["plot_category"] = filters.get(
            "plot_category"
        )

    # Location Type
    if filters.get("location_type"):
        conditions.append(
            "cp.location_type = %(location_type)s"
        )
        values["location_type"] = filters.get(
            "location_type"
        )

    # Land Type / Precinct
    if filters.get("land_type_or_pricient"):
        conditions.append(
            "cp.land_type_or_pricient = %(land_type_or_pricient)s"
        )
        values["land_type_or_pricient"] = filters.get(
            "land_type_or_pricient"
        )

    # Thram Number
    if filters.get("thram_no"):
        conditions.append(
            "cp.thram_no = %(thram_no)s"
        )
        values["thram_no"] = filters.get(
            "thram_no"
        )

    # Plot ID
    if filters.get("plot_id"):
        conditions.append(
            "cp.PlotID = %(plot_id)s"
        )
        values["plot_id"] = filters.get(
            "plot_id"
        )

    # Build WHERE clause
    where_clause = ""

    if conditions:
        where_clause = "WHERE " + " AND ".join(conditions)

    # Query
    data = frappe.db.sql(
        f"""
        SELECT
            cp.thram_no AS thram_no,
            cp.name AS name,
            cp.plot_id AS plot_id,
            cp.owner_name AS owner_name,
            cp.dzongkhag AS dzongkhag,
            cp.gewog_or_thromde AS gewog_or_thromde,
            cp.area AS area,
            cp.area_unit AS area_unit,
            cp.ownership_type AS ownership_type,
            cp.land_type_or_pricient AS land_type_or_pricient,
            cp.plot_category AS plot_category,
            cp.location_type AS location_type,
            cp.plot_history AS plot_history,
            1 AS count_value

        FROM `tabCrown  Property Registration` cp

        {where_clause}

        ORDER BY
            cp.dzongkhag ASC,
            cp.gewog_or_thromde ASC,
            cp.thram_no ASC
        """,
        values,
        as_dict=True
    )

    return data