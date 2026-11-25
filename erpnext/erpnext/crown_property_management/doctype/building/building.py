# Copyright (c) 2026, Frappe Technologies Pvt. Ltd. and contributors
# For license information, please see license.txt

# import frappe
from frappe.model.document import Document


class Building(Document):
	# begin: auto-generated types
	# This code is auto-generated. Do not modify anything in this block.

	from typing import TYPE_CHECKING

	if TYPE_CHECKING:
		from frappe.types import DF

		amended_from: DF.Link | None
		building_storied: DF.Int
		building_type: DF.Link | None
		fequency: DF.Link | None
		flat_no: DF.Data | None
		parent: DF.Data
		parentfield: DF.Data
		parenttype: DF.Data
		rental: DF.Link | None
		rental_amount: DF.Currency
		rental_status: DF.Link | None
		tenant__cid: DF.Data | None
		tenant_name: DF.Data | None
		tenant_no: DF.Data | None
	# end: auto-generated types
	pass
