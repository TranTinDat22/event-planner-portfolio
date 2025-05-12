import Event from "@/models/events.model";
import Invitation from "@/models/invitation.model";
import Discussion from "@/models/discussion.model";
// import Notification from "@/models/no";
import User from "@/models/users.model";

const getAllStatistics = async () => {
    // Retrieve all statistics simultaneously
    // const [eventStats, invitationStats, discussionStats, notificationStats, userStats] = await Promise.all([
    const [eventStats, invitationStats, discussionStats, userStats] =
        await Promise.all([
            getEventStats(),
            getInvitationStats(),
            getDiscussionStats(),
            // getNotificationStats(),
            getUserStats(),
        ]);

    return {
        events: eventStats,
        invitations: invitationStats,
        discussions: discussionStats,
        // notifications: notificationStats,
        users: userStats,
    };
};

/**
 * Retrieve event statistics including top organizers and most attended events
 */
const getEventStats = async () => {
    const totalEvents = await Event.countDocuments();
    const upcomingEvents = await Event.countDocuments({
        date: { $gte: new Date() },
    });
    const pastEvents = totalEvents - upcomingEvents;

    // Retrieve most attended events and top event organizers (example assumes attendance model)
    const mostAttendedEvents = await Event.aggregate([
        { $sort: { participants: -1 } }, // Sort events by participant count in descending order
        { $limit: 5 }, // Limit to top 5 events
        { $project: { name: 1, participants: 1 } }, // Include only name and participants
    ]);

    const topEventOrganizers = await Event.aggregate([
        { $unwind: "$organizers" },
        { $group: { _id: "$organizers", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 5 },
        { $project: { name: "$_id", count: 1 } },
    ]);

    return {
        total: totalEvents,
        upcoming: upcomingEvents,
        past: pastEvents,
        mostAttendedEvents,
        topEventOrganizers,
    };
};

/**
 * Retrieve invitation statistics
 */
const getInvitationStats = async () => {
    const totalInvitations = await Invitation.countDocuments();
    const accepted = await Invitation.countDocuments({ status: "accepted" });
    const declined = await Invitation.countDocuments({ status: "declined" });
    const pending = totalInvitations - accepted - declined;

    // Calculate average response time (assuming invitations have a 'createdAt' and 'updatedAt' field)
    const responseTimes = await Invitation.aggregate([
        { $match: { status: "accepted" } },
        {
            $project: {
                responseTime: { $subtract: ["$updatedAt", "$createdAt"] },
            },
        },
        {
            $group: {
                _id: null,
                averageResponseTime: { $avg: "$responseTime" },
            },
        },
    ]);
    const averageResponseTime = responseTimes[0]?.averageResponseTime || 0;

    return {
        total: totalInvitations,
        accepted,
        declined,
        pending,
        averageResponseTime,
    };
};

/**
 * Retrieve discussion statistics
 */
const getDiscussionStats = async () => {
    const totalThreads = await Discussion.countDocuments();
    const totalReplies = await Discussion.aggregate([
        { $group: { _id: null, totalReplies: { $sum: "$totalReplies" } } },
    ]);

    return {
        totalThreads,
        totalReplies: totalReplies[0]?.totalReplies || 0,
    };
};

/**
 * Retrieve notification statistics
 */
// const getNotificationStats = async () => {
//     const totalNotifications = await Notification.countDocuments();
//     const sent = await Notification.countDocuments({ status: "sent" });
//     const failed = await Notification.countDocuments({ status: "failed" });

//     return {
//         total: totalNotifications,
//         sent,
//         failed,
//     };
// };

/**
 * Retrieve user statistics including active users and new users per period
 */
const getUserStats = async () => {
    const totalUsers = await User.countDocuments();
    const activeUsers = await User.countDocuments({ isActive: true });

    // Active users in the last 7 days, 30 days
    const activeUsers7Days = await User.countDocuments({
        lastLogin: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }, // 7 days ago
    });
    const activeUsers30Days = await User.countDocuments({
        lastLogin: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) }, // 30 days ago
    });

    // New users in the current month
    const newUsersThisMonth = await User.countDocuments({
        createdAt: {
            $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1), // First day of the current month
        },
    });

    // Role distribution
    const roleDistribution = await User.aggregate([
        { $group: { _id: "$role", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
    ]);

    return {
        total: totalUsers,
        active: activeUsers,
        activeUsers7Days,
        activeUsers30Days,
        newUsersThisMonth,
        roleDistribution,
    };
};

export default { getAllStatistics };
