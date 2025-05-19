export interface Notification {
  _id: string;
  title: string;
  description: string;
  status: string;
  type: string;
  senderId: string;
  receiverId: string;
  createdAt?: string;
}