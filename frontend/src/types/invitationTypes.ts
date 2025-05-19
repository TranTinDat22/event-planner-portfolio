import { User } from "@/types/userTypes";

export interface Invitation {
    _id: string;
    title: string;
    description: string;
    senderId: string;
    receiverId: User;
    rsvpStatus: string; // Add more if needed
    event: {
        _id: string;
        title: string;
    };
    date: string;
    createdAt: string;
    updatedAt?: string;
    __v: number;
    expiresAt?: string;
}

export interface InvitationManagement {
    _id: string;
    title: string;
    receiverId: string;
    senderId: string;
    rsvpStatus: string;
    createdAt: string;
}

export interface ExtendedInvitation extends InvitationManagement {
    senderName: string;
    receiverName: string;
}

export interface InvitationHomepage {
  _id: string;
  title: string;
  description: string;
  createdAt: string;
}