export interface Invitation extends Document {
    _id: string;
    title: string;
    date?: Date;
    description: string;
    createdAt?: Date;
    rsvpStatus: boolean;
}