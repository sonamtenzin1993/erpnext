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
        },
         {
            "label": "Plot Status",
            "fieldname": "plot_status",
            "fieldtype": "Link",
            "options": "Plot Status",
            "width": 120
        },
        {
            "label": "Land User Type",
            "fieldname": "land_user_type",
            "fieldtype": "Data"
        },
         {
            "label": "Plot Location",
            "fieldname": "plot_location",
            "fieldtype": "Data"
        },
        {
            "label": "Item Name",
            "fieldname": "item_name",
            "fieldtype": "Data"
        },
        {
            "label": "Unit",
            "fieldname": "unit",
            "fieldtype": "Data"
        },
         {
            "label": "Quantity",
            "fieldname": "quantity",
            "fieldtype": "Int"
        },
         {
            "label": "Caretaker Name",
            "fieldname": "caretaker_name",
            "fieldtype": "Data"
        },
         {
            "label": "Caretaker Contact No",
            "fieldname": "caretaker_contact_no",
            "fieldtype": "Data"
        },
         {
            "label": "Thojo Lessee",
            "fieldname": "thojo_lessee",
            "fieldtype": "Data"
        },
         {
            "label": "Thojo CID",
            "fieldname": "thojo_cid",
            "fieldtype": "Data"
        },
         {
            "label": "Thojo Contact",
            "fieldname": "thojo_contact",
            "fieldtype": "Data"
        },
         {
            "label": "Thojo Item",
            "fieldname": "thojo_item",
            "fieldtype": "Data"
        },
         {
            "label": "Thojo Unit",
            "fieldname": "thojo_unit",
            "fieldtype": "Data"
        },
         {
            "label": "Thojo Quantity",
            "fieldname": "thojo_quantity",
            "fieldtype": "Int"
        },
         {
            "label": "Thojo collector Name",
            "fieldname": "thojo_collector_name",
            "fieldtype": "Data"
        },
         {
            "label": "Thojo Status",
            "fieldname": "thojo_status",
            "fieldtype": "Data"
        },
         {
            "label": "Thojo Usage",
            "fieldname": "thojo_usage",
            "fieldtype": "Data"
        },
         {
            "label": "Thojo Area",
            "fieldname": "thojo_sub_area",
            "fieldtype": "Data"
        },
        {
            "label": "Lessee CID",
            "fieldname": "lesee_cid",
            "fieldtype": "Data"
        },
        {
            "label": "Lesse Contact No",
            "fieldname": "lesse_contact_no",
            "fieldtype": "Data"
        },
         {
            "label": "Lessee",
            "fieldname": "lessee",
            "fieldtype": "Data"
        },
          {
            "label": "Lease Amount",
            "fieldname": "lease_amount",
            "fieldtype": "Float"
        },
          {
            "label": "Lease Start Date",
            "fieldname": "lease_start_date",
            "fieldtype": "Date"
        },
          {
            "label": "Lease End Date",
            "fieldname": "lease_end_date",
            "fieldtype": "Date"
        },
          {
            "label": "Frequency",
            "fieldname": "frequency",
            "fieldtype": "Data"
        },
          {
            "label": "Lease Status",
            "fieldname": "lease_status",
            "fieldtype": "Data"
        },
          {
            "label": "Rental",
            "fieldname": "rental",
            "fieldtype": "Data"
        },
          {
            "label": "Building Type",
            "fieldname": "building_type",
            "fieldtype": "Data"
        },
          {
            "label": "Lease Area",
            "fieldname": "lease_sub_area",
            "fieldtype": "Data"
        },
          {
            "label": "Building Type",
            "fieldname": "building_type",
            "fieldtype": "Data"
        },
          {
            "label": "Building Storied",
            "fieldname": "building_type",
            "fieldtype": "Data"
        },
          {
            "label": "Flat No",
            "fieldname": "flat_no",
            "fieldtype": "Data"
        },
          {
            "label": "Tenant Name",
            "fieldname": "tenant_name",
            "fieldtype": "Data"
        },
          {
            "label": "Tenant  CID",
            "fieldname": "tenant__cid",
            "fieldtype": "Data"
        },
        {
            "label": "Tenant No",
            "fieldname": "tenant_no",
            "fieldtype": "Data"
        },
        {
            "label": "Rental Amount",
            "fieldname": "rental_amount",
            "fieldtype": "Float"
        },
        {
            "label": "Fequency",
            "fieldname": "fequency",
            "fieldtype": "Data"
        },
        {
            "label": "Rental Status",
            "fieldname": "rental_status",
            "fieldtype": "Data"
        },
        {
            "label": "Field Observation",
            "fieldname": "field_observation",
            "fieldtype": "Data"
        },
        {
            "label": "Monitoring Statusn",
            "fieldname": "monitoring_status",
            "fieldtype": "Data"
        },
        
    ]


def get_data(filters):
    conditions = []
    values = {}
    # Plot Category
    if filters.get("plot_category"):
        conditions.append(
            "cp.plot_category = %(plot_category)s"
        )
        values["plot_category"] = filters.get(
            "plot_category"
        )

    # Plot Status
    if filters.get("plot_status"):
        conditions.append("cps.plot_status = %(plot_status)s")
        values["plot_status"] = filters.get("plot_status")

    # Dzongkhag
    if filters.get("dzongkhag"):
        conditions.append("cp.dzongkhag = %(dzongkhag)s")
        values["dzongkhag"] = filters.get("dzongkhag")

    # Gewog / Thromde
    if filters.get("gewog_or_thromde"):
        conditions.append(
            "cp.gewog_or_thromde = %(gewog_or_thromde)s"
        )
        values["gewog_or_thromde"] = filters.get("gewog_or_thromde")

    # Ownership Type
    if filters.get("ownership_type"):
        conditions.append(
            "cp.ownership_type = %(ownership_type)s"
        )
        values["ownership_type"] = filters.get("ownership_type")

    # Location Type
    if filters.get("location_type"):
        conditions.append(
            "cp.location_type = %(location_type)s"
        )
        values["location_type"] = filters.get("location_type")

    # Thram Number
    if filters.get("thram_no"):
        conditions.append(
            "cp.thram_no = %(thram_no)s"
        )
        values["thram_no"] = filters.get("thram_no")

    # Plot ID
    if filters.get("plot_id"):
        conditions.append(
            "cp.plot_id = %(plot_id)s"
        )
        values["plot_id"] = filters.get("plot_id")

    # Build WHERE clause
    where_clause = ""

    if conditions:
        where_clause = "WHERE " + " AND ".join(conditions)

    # Query
    query = f"""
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

            1 AS count_value,

            cps.plot_status AS plot_status,

            t.thojo_lessee AS thojo_lessee,
            t.thojo_cid AS thojo_cid,
            t.thojo_contact AS thojo_contact,
            t.thojo_item AS thojo_item,
            t.thojo_unit AS thojo_unit,
            t.thojo_quantity AS thojo_quantity,
            t.thojo_usage AS thojo_usage,
            t.thojo_collector_name AS thojo_collector_name,
            t.thojo_status AS thojo_status,
            t.thojo_sub_area as thojo_sub_area,

            b.rental AS rental,
            b.building_type AS building_type,
            b.building_storied AS building_storied,
            b.flat_no AS flat_no,
            b.tenant_name AS tenant_name,
            b.tenant__cid AS tenant__cid,
            b.tenant_no AS tenant_no,
            b.rental_amount AS rental_amount,
            b.rental_status AS rental_status,
            b.fequency AS fequency,
            l.lesee_cid AS lesee_cid,
            l.lesse_contact_no AS lesse_contact_no,
            l.lessee AS lessee,
            l.lease_amount AS lease_amount,
            l.lease_start_date AS lease_start_date,
            l.lease_end_date AS lease_end_date,
            l.frequency AS frequency,
            l.lease_sub_area,
            fb.field_observation AS field_observation,
            fb.field_observation_date AS field_observation_date

        FROM `tabCrown  Property Registration` cp

        INNER JOIN `tabCrown Property Status` cps
            ON cps.crown_property_id = cp.name

        LEFT JOIN `tabThojo` t
            ON cps.name = t.parent

        LEFT JOIN `tabLease` l
            ON cps.name = l.parent

        LEFT JOIN `tabBuilding` b
            ON cps.name = b.parent

        LEFT JOIN `tabField  Observation` fb
            ON cps.name = fb.parent

        {where_clause}
    """

    data = frappe.db.sql(
        query,
        values,
        as_dict=True
    )

    return data



# def get_data(filters):
    conditions = []
    values = {}
    
    # Plot Status
    if filters.get("plot_category"):
        conditions.append("cp.plot_category = %(plot_category)s")
        values["plot_category"] = filters.get("plot_category")
    
    # Plot Status
    if filters.get("plot_status"):
        conditions.append("cps.plot_status = %(plot_status)s")
        values["plot_status"] = filters.get("plot_status")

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
        
    # Location Type
    if filters.get("location_type"):
        conditions.append(
            "cp.location_type = %(location_type)s"
        )
        values["location_type"] = filters.get(
            "location_type"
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
            1 AS count_value,
            t.thojo_lessee AS thojo_lessee,
            t.thojo_cid AS thojo_cid,
            t. thojo_contact AS thojo_contact,
            t.thojo_item  AS thojo_item,
            t.thojo_unit  AS thojo_unit,
            t.thojo_quantity AS thojo_quantity,
            t.thojo_usage AS thojo_usage,
            t.thojo_collector_name AS thojo_collector_name,
            t.thojo_status AS thojo_status,
            b.rental AS rental,
            b.building_type AS building_type,
            b.building_storied AS building_storied,
            b.flat_no AS flat_no,
            b.tenant_name  AS tenant_name,
            b.tenant__cid AS tenant__cid,
            b.tenant_no AS tenant_no,
            b.rental_amount AS rental_amount,
            b.requency AS requency,
            b.rental_status  AS rental_status,
            b.fequency AS fequency,
            l.lesee_cid AS lesee_cid,
            l.lesse_contact_no AS lesse_contact_no,
            l.lessee AS lessee,
            l.lease_amount AS lease_amount,
            l.lease_start_date AS lease_start_date,
            l.lease_end_date AS lease_end_date,
            l.frequency AS frequency,
            fb.field_observation AS field_observation_date,
            fb.field_observation_date AS field_observation_date,
            cps.plot_status AS plot_status     
        FROM  `tabCrown  Property Registration` cp 
        INNER JOIN `tabCrown Property Status` cps ON cps.crown_property_id=cp.name
	    LEFT JOIN `tabThojo` t ON cps.name=t.parent
	    LEFT JOIN `tabLease` l ON cps.name=l.parent
        LEFT JOIN `tabBuilding` b ON cps.name=b.parent
        LEFT JOIN `tabField  Observation` fb ON cps.name=fb.parent;
        {where_clause}
        """,
        values,
        as_dict=True
    )

    return data