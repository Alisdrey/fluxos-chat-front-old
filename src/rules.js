const rules = {
	user: {
		static: [
			"drawer-connection:view",
			"drawer-user-items:view"
		],
	},

	admin: {
		static: [
			"dashboard:view",
			"drawer-admin-items:view",
			"drawer-announcements:view",
			"tickets-manager:showall",
			"user-modal:editProfile",
			"user-modal:editQueues",
			"ticket-options:deleteTicket",
			"contacts-page:deleteContact",
			"connections-page:actionButtons",
			"connections-page:addConnection",
			"drawer-connection:view",
			"connections-page:editOrDeleteConnection",
			"drawer-lider-items:view",
			"drawer-user-items:view"
		],
	},
	lider: {
		static: [
			"dashboard:view",
			"drawer-lider-items:view",
			"drawer-announcements:view",
			"ticket-options:deleteTicket",
			"contacts-page:deleteContact",
			"connections-page:actionButtons",
			"drawer-connection:view",
			"connections-page:addConnection",
			"connections-page:editOrDeleteConnection",
			"drawer-user-items:view",
			"drawer-lider-items:view"
		],
	},
};

export default rules;
