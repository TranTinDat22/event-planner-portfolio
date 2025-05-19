import { RoutePath } from "@/constants/route.constants";

/**
 * Defines the navigation configuration for user-facing routes in the application.
 * Each property represents a navigation item with a display label and a corresponding route path.
 *
 * @property HOME - Navigation item for the dashboard/home page.
 * @property EVENT - Navigation item for the events listing page.
 * @property INVITATION - Navigation item for the invitations page.
 * @property DISCUSSION - Navigation item for the discussion boards page.
 * @property NOTIFICATION - Navigation item for the notifications page.
 */
export const UserNavigation = {
    HOME: { label: "Home", path: RoutePath.DASHBOARD },
    EVENT: { label: "Events", path: RoutePath.EVENTS },
    INVITATION: { label: "Invitations", path: RoutePath.INVITATIONS },
    DISCUSSION: { label: "Discussion Boards", path: RoutePath.DISCUSSIONS },
    NOTIFICATION: { label: "Notifications", path: RoutePath.NOTIFICATIONS },
};
