import path from "path";

export const AdminNavigation = {
    HOME: { label: "Home", path: "/admin/dashboard" },
    USER: { label: "User Management", path: "/usermanagement/view" }, // /admin/users
    EVENT: {
        label: "Event Overview",
        path: "/events",
        children: [
            { label: "My Event", path: "/events" },
            { label: "Event Management", path: "/eventmanagement/view" }, // /admin/events/manage
        ],
    },
    INVITATION: {
        label: "Invitation Overview",
        path: "/invitations",
        children: [
            {
                label: "My Invitations",
                path: "/invitations",
            },
            {
                label: "Invitation Management",
                path: "/admin/invitations", // "/admin/invitations/manage"
            },
        ],
    },
    NOTIFICATION: {
        label: "Notification Center",
        path: "/notifications",
        children: [
            {
                label: "My Notifications",
                path: "/notifications",
            },
            {
                label: "Notification Management",
                path: "/admin/notifications",
            },
        ],
    },
    SETTINGS: {
        label: "Settings",
        path: "/admin/settings",
    },
};

export const AdminNavigationPage = {
    HOME: { label: "Home", path: "/admin/dashboard" },
    USER_MANAGEMENT: { label: "User Management", path: "/admin/users" },
    EVENT_MANAGEMENT: { label: "Event Management", path: "/admin/events" },
    INVITATION_MANAGEMENT: {
        label: "Invitation Management",
        path: "/admin/invitations",
    },
    NOTIFICATION_MANAGEMENT: {
        label: "Notifications",
        path: "/admin/notifications",
    },
    SETTING_MANAGEMENT: { label: "Settings", path: "/admin/settings" },
};
