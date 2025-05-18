// types/statistics.ts
export interface StatisticsType {
  // Events
  totalEvents: number;
  upcomingEvents: number;
  pastEvents: number;
  topEventOrganizers: { organizerId: string; count: number; }[];
  mostAttendedEvents: { name: string; participantCount: number }[];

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
  notificationTypes: { type: string; count: number }[];
  notificationEngagement: {
    opened: number;
    ignored: number;
  };

  // Users
  totalUsers: number;
  newUsersThisMonth: number;
  roleDistribution: { role: string; count: number }[];
}
