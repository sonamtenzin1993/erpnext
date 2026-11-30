# Copyright (c) 2026, Frappe Technologies Pvt. Ltd. and contributors
# For license information, please see license.txt

# import frappe
from frappe.model.document import Document


class Lease(Document):
	# begin: auto-generated types
	# This code is auto-generated. Do not modify anything in this block.

	from typing import TYPE_CHECKING

	if TYPE_CHECKING:
		from frappe.types import DF

		amended_from: DF.Link | None
		frequency: DF.Link | None
		lease_amount: DF.Data | None
		lease_end_date: DF.Date | None
		lease_start_date: DF.Date | None
		lease_status: DF.Link | None
		lease_sub_area: DF.Float
		lesee_cid: DF.Data | None
		lesse_contact_no: DF.Data | None
		lessee: DF.Data | None
		name: DF.Int | None
		parent: DF.Data
		parentfield: DF.Data
		parenttype: DF.Data
	# end: auto-generated types
	pass
