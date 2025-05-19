/**
 * This emum represents the different statuses a notification can have.
 */
export enum NotificationStatus {
    UNREAD = "unread",
    READ = "read",
}

/**
 * This enum represents the different types of notifications that can be sent.
 */
export enum NotificationType {
    GENERAL = "general",
    REMINDER = "reminder",
    UPDATE = "update",
    CANCEL = "cancel",
}
