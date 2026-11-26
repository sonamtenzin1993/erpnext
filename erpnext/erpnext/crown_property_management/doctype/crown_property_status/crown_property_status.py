# Copyright (c) 2026, Frappe Technologies Pvt. Ltd. and contributors
# For license information, please see license.txt

# import frappe
from frappe.model.document import Document


class CrownPropertyStatus(Document):
	# begin: auto-generated types
	# This code is auto-generated. Do not modify anything in this block.

	from typing import TYPE_CHECKING

	if TYPE_CHECKING:
		from erpnext.crown_property_management.doctype.building.building import Building
		from erpnext.crown_property_management.doctype.field__observation.field__observation import FieldObservation
		from erpnext.crown_property_management.doctype.lease.lease import Lease
		from erpnext.crown_property_management.doctype.lhakhang_thram.lhakhang_thram import LhakhangThram
		from erpnext.crown_property_management.doctype.thojo.thojo import Thojo
		from frappe.types import DF

		amended_from: DF.Link | None
		building: DF.Table[Building]
		crown_property_id: DF.Link
		field_observation: DF.Table[FieldObservation]
		land_user_type: DF.Link | None
		lease: DF.Table[Lease]
		lhakhang_thram: DF.Table[LhakhangThram]
		plot_location: DF.Data | None
		plot_status: DF.Link | None
		thojo: DF.Table[Thojo]
	# end: auto-generated types
	pass
