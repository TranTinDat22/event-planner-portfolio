// types/eventTypes.ts

import { User } from './userTypes';

export interface Event {
  _id: string;
  title: string;
  location: string;
  description: string;
  date: string;
  startTime: string;
  endTime: string;
  theme: string;
  type: 'Public' | 'Private';
  status: string;
  imageUrl?: string;
  organizerId: User;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface EventType {
  length: number;
  _id: string;
  title: string;
  location: string;
  description: string;
  date: string;
  startTime: string;
  endTime: string;
  theme: string;
  type: 'Public' | 'Private';
  status: string;
  imageUrl?: string;
  organizerId: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}
