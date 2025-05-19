// "_id": "681cd7863a62258ad279fea9",

import { User } from "@/types/userTypes";

export interface RequestType {
  _id: string;
  eventId: string;
  attendeeId: User;
  status: string; // Add more if needed
  createdAt: string;
  updatedAt?: string;
  __v: number;
}
