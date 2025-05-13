import { UserRole } from "@/enums/user.enums";

export interface UserAuth {
    _id: string;
    username: string;
    name: string;
    email: string;
    avatar?: string;
    dateOfBirth?: string;
    role: UserRole;
    verified?: boolean;
    createdAt?: string;
    updatedAt?: string;
    __v?: number;
}