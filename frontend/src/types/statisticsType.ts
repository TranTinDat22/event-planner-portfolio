// types/statistics.ts
export interface StatisticsType {
  // Events
  totalEvents: number;
  upcomingEvents: number;
  pastEvents: number;
  topEventOrganizers: { organizerId: string; count: number; }[];
  mostAttendedEvents: { _id: string; participantCount: number }[];

  // Invitations
  totalInvitations: number;
  acceptedInvitations: number;
  declinedInvitations: number;
  pendingInvitations: number;
  averageResponseTime: number;

  // Discussions
  totalThreads: number;
  topBoards: { boardId: string; postCount: number }[];
  topContributors: { userId: string; contributionCount: number }[];

  // Notifications
  totalNotifications: number;
  unreadNotifications: number;
  notificationTypes: NotificationTypesObject;

  // Users
  totalUsers: number;
  newUsersThisMonth: number;
  roleDistribution: { _id: string; count: number }[];
}

export interface NotificationTypesObject {
  reminder: number;
  update: number;
  cancel: number;
  general: number;
}