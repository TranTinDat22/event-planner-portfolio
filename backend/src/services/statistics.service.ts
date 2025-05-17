import Event from "@/models/events.model";
import Invitation from "@/models/invitation.model";
import Discussion from "@/models/discussion.model";
import Notification from "@/models/notification.model";
import User from "@/models/users.model";
import { formatResponseTime } from "@/helpers/time.helpers";
import {
    NotificationStatus,
    NotificationType,
} from "@/enums/notification.enums";
import { InvitationStatus } from "@/enums/invitation.enums";

export const getAllStat = async () => {
    // Retrieve all statistics simultaneously
    const [
        eventStats,
        invitationStats,
        discussionStats,
        notificationStats,
        userStats,
    ] = await Promise.all([
        getEventStats(),
        getInvitationStats(),
        getDiscussionStats(),
        getNotificationStats(),
        getUserStats(),
    ]);

    return {
        events: eventStats,
        invitations: invitationStats,
        discussions: discussionStats,
        notifications: notificationStats,
        users: userStats,
    };
};

/**
 * Retrieve event statistics including top organizers and most attended events
 */
export const getEventStats = async () => {
    const totalEvents = await Event.countDocuments();
    const upcomingEvents = await Event.countDocuments({
        date: { $gte: new Date() },
    });
    const pastEvents = totalEvents - upcomingEvents;

    // Retrieve most attended events and top event organizers (example assumes attendance model)
    const mostAttendedEvents = await Event.aggregate([
        {
            $lookup: {
                from: "groups",
                localField: "_id",
                foreignField: "eventId",
                as: "groups",
            },
        },
        {
            $addFields: {
                participantCount: {
                    $sum: {
                        $map: {
                            input: "$groups",
                            as: "group",
                            in: { $size: "$$group.userIds" },
                        },
                    },
                },
            },
        },
        { $project: { name: 1, participantCount: 1 } },
        { $sort: { participantCount: -1 } },
        { $limit: 5 },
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
export const getInvitationStats = async () => {
    const totalInvitations = await Invitation.countDocuments();
    const accepted = await Invitation.countDocuments({ rsvpStatus: InvitationStatus.ACCEPTED });
    const declined = await Invitation.countDocuments({ rsvpStatus: InvitationStatus.DECLINED });
    const pending = totalInvitations - accepted - declined;

    // Calculate average response time (assuming invitations have a 'createdAt' and 'updatedAt' field)
    const responseTimes = await Invitation.aggregate([
        { $match: { rsvpStatus: InvitationStatus.ACCEPTED } },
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
        averageResponseTime: formatResponseTime(averageResponseTime),
    };
};

/**
 * Retrieve discussion statistics
 */
export const getDiscussionStats = async () => {
    const totalThreads = await Discussion.countDocuments();
    // Retrieve top 3 active boards by counting the number of messages in each board
    const topBoards = await Discussion.aggregate([
        { $unwind: "$messages" },
        { $group: { _id: "$boardId", messageCount: { $sum: 1 } } },
        { $sort: { messageCount: -1 } },
        { $limit: 3 },
        { $project: { boardId: "$_id", messageCount: 1 } },
    ]);

    // Retrieve top contributors by counting the number of messages sent by each user
    const topContributors = await Discussion.aggregate([
        { $unwind: "$messages" },
        { $group: { _id: "$messages.senderId", messageCount: { $sum: 1 } } },
        { $sort: { messageCount: -1 } },
        { $limit: 5 },
        { $project: { userId: "$_id", messageCount: 1 } },
    ]);
    return {
        totalThreads,
        topBoards: topBoards.map((item) => ({
            boardId: item.boardId,
            postCount: item.messageCount,
        })),
        topContributors: topContributors.map((item) => ({
            userId: item.userId,
            contributionCount: item.messageCount,
        })),
    };
};

/**
 * Retrieve notification statistics
 */
export const getNotificationStats = async () => {
    const totalNotifications = await Notification.countDocuments();
    const unread = await Notification.countDocuments({
        status: NotificationStatus.UNREAD,
    });

    const reminder = await Notification.countDocuments({
        type: NotificationType.REMINDER,
    });
    const updated = await Notification.countDocuments({
        type: NotificationType.UPDATE,
    });
    const cancelled = await Notification.countDocuments({
        type: NotificationType.CANCEL,
    });
    const general = await Notification.countDocuments({
        type: NotificationType.GENERAL,
    });

    return {
        total: totalNotifications,
        unread,
        reminder,
        updated,
        cancelled,
        general,
    };
};

/**
 * Retrieve user statistics including active users and new users per period
 */
export const getUserStats = async () => {
    const totalUsers = await User.countDocuments();
    const activeUsers = await User.countDocuments({ isActive: true });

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
        newUsersThisMonth,
        roleDistribution,
    };
};
