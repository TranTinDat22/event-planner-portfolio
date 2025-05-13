// "_id": "681cd7863a62258ad279fea9",

import { User } from "./userTypes";

export interface RequestType {
  _id: string;
  event_id: string;
  attendee_id: User;
  status: string; // Add more if needed
  createdAt: string;
  updatedAt?: string;
  __v: number;
}
