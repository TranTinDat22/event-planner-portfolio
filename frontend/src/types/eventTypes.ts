export interface Event {
    _id: string;
    title: string;
    location: string;
    description: string;
    date: string;
    startTime: string;
    endTime: string; 
    theme: string,
    type: "Public" | "Private";
    status: string;
    image_url?: string; 
    organizerId: string
  }
  