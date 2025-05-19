import { User } from "@/types/userTypes";
  
  export interface Invitation {
    _id: string;
    title: string;
    description: string;
    senderId: string;
    receiverId: User;
    rsvpStatus: string; // Add more if needed
    event: {
        _id: string,
        title: string,
    },
    date: string;
    createdAt: string;
    updatedAt?: string;
    __v: number;
    expiresAt?: string;
  }
  
