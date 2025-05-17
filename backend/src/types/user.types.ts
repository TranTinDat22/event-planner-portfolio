import { UserRole, UserStatus } from "@/enums/user.enums";

/**
 * Represents the essential information stored in a user's session.
 */
export type UserSession = {
    /** Unique identifier for the user */
    id: string;
    /** Role assigned to the user */
    role: UserRole;
    /** Current status of the user */
    status: UserStatus;
};
