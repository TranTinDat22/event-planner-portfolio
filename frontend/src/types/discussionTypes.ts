import { Organizer } from '@/types/userTypes';

export interface Discussion {
  _id: string;
  title: string;
  content?: string;
  eventId: string;
  organizerId: Organizer;
  createdAt: Date;
  is_locked?: boolean;
}