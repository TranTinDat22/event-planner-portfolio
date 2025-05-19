import { RoutePath } from "@/constants/route.constants";

/**
 * Defines the navigation structure for the admin panel.
 *
 * Each key represents a main navigation item, containing a label for display and a path for routing.
 * Some items, such as `MANAGEMENT`, include a `children` array for nested navigation options.
 *
 * @property {Object} HOME - Navigation item for the dashboard home.
 * @property {Object} EVENT - Navigation item for managing events.
 * @property {Object} INVITATION - Navigation item for viewing invitations.
 * @property {Object} NOTIFICATION - Navigation item for the notification center.
 * @property {Object} MANAGEMENT - Navigation item for management features, including nested children for user, event, invitation, notification management, and statistics.
 * @property {Object} SETTINGS - Navigation item for admin settings.
 *
 */
export const AdminNavigation = {
    HOME: { label: "Home", path: RoutePath.DASHBOARD },

    EVENT: {
        label: "My Event",
        path: RoutePath.EVENTS,
    },

    INVITATION: {
        label: "Invitation Overview",
        path: RoutePath.INVITATIONS,
    },

    NOTIFICATION: {
        label: "Notification Center",
        path: RoutePath.NOTIFICATIONS,
    },

    MANAGEMENT: {
        label: "Management",
        path: RoutePath.STATISTICS,
        children: [
            { label: "User Management", path: RoutePath.USER_MANAGEMENT },
            { label: "Event Management", path: RoutePath.EVENT_MANAGEMENT },
            {
                label: "Invitation Management",
                path: RoutePath.ADMIN_INVITATIONS,
            },
            {
                label: "Notification Management",
                path: RoutePath.ADMIN_NOTIFICATIONS,
            },
            { label: "Statistics", path: RoutePath.STATISTICS },
        ],
    },

    SETTINGS: {
        label: "Settings",
        path: RoutePath.ADMIN_SETTINGS,
    },
};
