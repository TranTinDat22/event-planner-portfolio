// types/eventTypes.ts

import { User } from "@/types/userTypes";
import { EventType as EventTypeEnum } from "@/enums/event.enums";
import { EventTheme } from "@/enums/event.enums";
export interface Event {
    _id: string;
    title: string;
    location: string;
    description: string;
    date: string;
    startTime: string;
    endTime: string;
    theme: string;
    type: "Public" | "Private";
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
    type: "Public" | "Private";
    status: string;
    imageUrl?: string;
    organizerId: string;
    createdAt: string;
    updatedAt: string;
    __v: number;
}

export interface AttendedEvent {
    title: string;
    organizerId: { id: string; username: string };
    type: EventTypeEnum;
    date: string;
}

export type AttendedEventWithCount = AttendedEvent & {
    participantCount: number;
};

// Define the structure of the event data
export interface EventData {
    title: string;
    location: string;
    description: string;
    startTime: string;
    endTime: string;
    date: string;
    theme: EventTheme;
    type: "Public" | "Private";
    status?: "Ongoing" | "Completed" | "Coming Soon";
    imageUrl?: string;
    attendees?: string[];
}
