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

export interface Organizer {
  _id: string;
  username: string;
  name: string;
  email: string;
}

export interface UserManagement {
  _id: string;
  username: string;
  email: string;
  dateOfBirth: string;
}