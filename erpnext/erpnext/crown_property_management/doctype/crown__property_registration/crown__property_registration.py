# Copyright (c) 2026, Frappe Technologies Pvt. Ltd. and contributors
# For license information, please see license.txt

# import frappe
from frappe.model.document import Document


class CrownPropertyRegistration(Document):
	# begin: auto-generated types
	# This code is auto-generated. Do not modify anything in this block.

	from typing import TYPE_CHECKING

	if TYPE_CHECKING:
		from erpnext.crown_property_management.doctype.geo_coordinate.geo_coordinate import GeoCoordinate
		from frappe.types import DF

		amended_from: DF.Link | None
		area: DF.Float
		area_unit: DF.Data
		dzongkhag: DF.Data
		geo_coordinate: DF.Table[GeoCoordinate]
		gewog_or_thromde: DF.Data
		land_type_or_pricient: DF.Data | None
		location_type: DF.Data | None
		owner_name: DF.Data
		ownership_type: DF.Data
		plot_category: DF.Data | None
		plot_history: DF.TextEditor | None
		plot_id: DF.Data
		thram_no: DF.Int
	# end: auto-generated types
	pass
