# Copyright (c) 2026, Frappe Technologies Pvt. Ltd. and contributors
# For license information, please see license.txt

# import frappe
from frappe.model.document import Document


class Thojo(Document):
	# begin: auto-generated types
	# This code is auto-generated. Do not modify anything in this block.

	from typing import TYPE_CHECKING

	if TYPE_CHECKING:
		from frappe.types import DF

		parent: DF.Data
		parentfield: DF.Data
		parenttype: DF.Data
		thojo_cid: DF.Data | None
		thojo_collector_name: DF.Data | None
		thojo_contact: DF.Data | None
		thojo_item: DF.Link | None
		thojo_lessee: DF.Data | None
		thojo_quantity: DF.Int
		thojo_status: DF.Link | None
		thojo_sub_area: DF.Float
		thojo_unit: DF.Link | None
		thojo_usage: DF.LongText | None
	# end: auto-generated types
	pass
