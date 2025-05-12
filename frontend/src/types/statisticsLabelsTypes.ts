import { StatisticsType } from "@/types/statisticsType";

export const statisticsLabels: Record<keyof StatisticsType, string> = {
    totalEvents: "Total number of events created",
    upcomingEvents: "Number of upcoming events",
    pastEvents: "Number of past events",
    topEventOrganizers: "Top 3 event organizers",
    mostAttendedEvents: "Top 3 most attended events",

    totalInvitations: "Total invitations sent",
    acceptedInvitations: "Accepted invitations",
    declinedInvitations: "Declined invitations",
    pendingInvitations: "Pending invitations",
    averageResponseTime: "Average response time",

    totalThreads: "Total discussion threads",
    repliesPerBoard: "Replies per board",
    topBoards: "Top 3 active boards",
    topContributors: "Top contributors",

    totalNotifications: "Total notifications sent",
    notificationTypes: "Notification types",
    notificationEngagement: "Notification engagement",

    totalUsers: "Total registered users",
    activeUsers7Days: "Active users (last 7 days)",
    activeUsers30Days: "Active users (last 30 days)",
    newUsersThisMonth: "New users this month",
    roleDistribution: "Role distribution",
};
