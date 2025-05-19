export interface Message {
  messageId: string;
  discussionId: string;
  parentMessageId?: string;
  authorId: string;
  content: string;
  createdAt: Date;
  authorName?: string;
}
