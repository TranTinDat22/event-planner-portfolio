import { RoutePath } from "@/constants/route.constants";

export const AdminNavigation = {
    HOME: { label: "Home", path: RoutePath.DASHBOARD },
    USER: { label: "User Management", path: RoutePath.USER_MANAGEMENT },

    EVENT: {
        label: "Event Overview",
        path: RoutePath.EVENTS,
        children: [
            { label: "My Event", path: RoutePath.EVENTS },
            { label: "Event Management", path: RoutePath.EVENT_MANAGEMENT },
        ],
    },

    INVITATION: {
        label: "Invitation Overview",
        path: RoutePath.INVITATIONS,
        children: [
            { label: "My Invitations", path: RoutePath.INVITATIONS },
            {
                label: "Invitation Management",
                path: RoutePath.ADMIN_INVITATIONS,
            },
        ],
    },

    NOTIFICATION: {
        label: "Notification Center",
        path: RoutePath.NOTIFICATIONS,
        children: [
            { label: "My Notifications", path: RoutePath.NOTIFICATIONS },
            {
                label: "Notification Management",
                path: RoutePath.ADMIN_NOTIFICATIONS,
            },
        ],
    },

    SETTINGS: {
        label: "Settings",
        path: RoutePath.ADMIN_SETTINGS,
    },
};
