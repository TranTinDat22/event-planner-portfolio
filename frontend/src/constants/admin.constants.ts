import { RoutePath } from "@/constants/route.constants";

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
