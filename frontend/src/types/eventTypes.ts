// types/eventTypes.ts

interface User {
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

export interface Event {
  _id: string;
  title: string;
  location: string;
  description: string;
  date: string;
  start_time: string;
  end_time: string;
  theme: string;
  type: 'Public' | 'Private';
  status: string;
  image_url?: string;
  organizer_id: User; // ✅ already correct
  createdAt: string;
  updatedAt: string;
  __v: number;
}
