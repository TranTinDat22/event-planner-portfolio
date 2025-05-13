import { UserRole, UserStatus } from "@/enums/user.enums";

export type UserSessionType = {
    _id: string;
    role: UserRole;
    status: UserStatus;
};
