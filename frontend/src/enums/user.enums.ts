export enum UserRole {
    ADMIN = "admin",
    USER = "user",
}

export enum UserStatus {
    ACTIVE = "active",
    BANNED = "banned",
}

export const UserNavigation = {
    HOME: { label: "Home", path: "/dashboard" },
    EVENT: { label: "Events", path: "/events" },
    INVITATION: { label: "Invitations", path: "/invitations" },
    DISCUSSION: { label: "Discussion Boards", path: "/discussions" },
    NOTIFICATION: { label: "Notifications", path: "/notifications" },
};

export const UserNavigationPage = {
    HOME: { label: "Home", path: "/dashboard" },
    EVENT: { label: "Events", path: "/events" },
    INVITATION: { label: "Invitations", path: "/invitations" },
    DISCUSSION_BOARD: { label: "Discussion Boards", path: "/discussions" },
    NOTIFICATION: { label: "Notifications", path: "/notifications" },
};
