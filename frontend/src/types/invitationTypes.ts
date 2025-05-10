export interface User {
    _id: string;
    username: string;
    name: string;
    email: string;
    dateOfBirth: string;
    verified: boolean;
    avatar: string | null;
    createdAt: string;
    updatedAt: string;
    __v: number;
  }
  
  export interface Invitation {
    _id: string;
    title: string;
    description: string;
    senderId: string;
    receiverId: User;
    rsvpStatus: string; // Add more if needed
    event: string;
    date: string;
    createdAt: string;
    updatedAt?: string;
    __v: number;
    expiresAt?: string;
  }
  