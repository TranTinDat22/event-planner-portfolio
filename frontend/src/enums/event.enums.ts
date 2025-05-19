/**
 * Enum representing the possible statuses of an event.
 */
export enum EventStatus {
  COMPLETED = "Completed",
  COMINGSOON = "Coming Soon",
  ONGOING = "Ongoing",
  CANCELLED = "Cancelled",
}

/**
 * Enum representing the possible types of events.
 */
export enum EventType {
  PUBLIC = "Public",
  PRIVATE = "Private",
}

/**
 * Enum representing the possible themes of an event.
 */
export enum EventTheme {
    Party = "Party",
    Competition = "Competition",
    Anniversary = "Anniversary",
    Wedding = "Wedding",
    Webinar = "Webinar",
    Meeting = "Meeting",
    Conference = "Conference",
    Other = "Other",
}