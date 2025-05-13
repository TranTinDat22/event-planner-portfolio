import { StatisticsType } from "@/types/statisticsType";

export const statisticsLabels: Record<keyof StatisticsType, string> = {
    totalEvents: "Total events",
    upcomingEvents: "Upcoming events",
    pastEvents: "Past events",
    topEventOrganizers: "Top 3 event organizers",
    mostAttendedEvents: "Top 3 most attended events",

    totalInvitations: "Total invitations",
    acceptedInvitations: "Accepted invitations",
    declinedInvitations: "Declined invitations",
    pendingInvitations: "Pending invitations",
    averageResponseTime: "Average response time",

    totalThreads: "Total discussion threads",
    topBoards: "Top 3 active boards", 
    topContributors: "Top contributors",

    totalNotifications: "Total notifications",
    notificationTypes: "Notification types",
    notificationEngagement: "Notification engagement", // How many noti is read

    totalUsers: "Total registered users",
    newUsersThisMonth: "New users this month",
    roleDistribution: "Role distribution",
};
