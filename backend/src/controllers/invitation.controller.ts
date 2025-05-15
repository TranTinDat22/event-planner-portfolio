import { Request, Response } from "express";
import mongoose from "mongoose";
import Invitation from "@/models/invitation.model";
import {
    OK,
    NOT_FOUND,
    BAD_REQUEST,
    CREATED,
    CONFLICT,
} from "@/constants/http";
import catchErrors from "@/utils/catchErrors";
import { InvitationStatus } from "@/enums/invitation.enums";
import UserModel from "@/models/users.model";
import SettingService from "@/services/settings.service";
import appAssert from "@/utils/appAssert";

/**
 * Get all invitations, sorted by creation date (newest first)
 */
export const getAllInvitations = catchErrors(
    async (req: Request, res: Response): Promise<void> => {
        const invitations = await Invitation.find({}).sort({ createdAt: -1 });
        res.status(OK).json(invitations);
    }
);

/**
 * Get invitations by event ID, excluding RSVP status "notification"
 */
export const getInvitationsByEventId = catchErrors(
    async (req: Request, res: Response): Promise<void> => {
        const { eventId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(eventId)) {
            res.status(BAD_REQUEST).json({ error: "Event ID is invalid" });
            return;
        }

        const invitations = await Invitation.find({
            event: new mongoose.Types.ObjectId(eventId),
        })
            .sort({ createdAt: -1 })
            .populate([
                { path: "event", select: "title" },
                { path: "receiverId", select: "-password" },
            ]);
        res.status(OK).json(invitations);
    }
);

/**
 * Get invitations by receiver ID, excluding RSVP status "notification"
 */
export const getInvitationsByReceiver = catchErrors(
    async (req: Request, res: Response): Promise<void> => {
        const { receiverId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(receiverId)) {
            res.status(BAD_REQUEST).json({ error: "Receiver ID is invalid" });
            return;
        }

        const invitations = await Invitation.find({
            receiverId: new mongoose.Types.ObjectId(receiverId),
        });
        res.status(OK).json(invitations);
    }
);

/**
 * Get invitations by sender ID
 */
export const getInvitationsBySender = catchErrors(
    async (req: Request, res: Response): Promise<void> => {
        const { senderId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(senderId)) {
            res.status(BAD_REQUEST).json({ error: "Sender ID is invalid" });
            return;
        }

        const invitations = await Invitation.find({
            senderId: new mongoose.Types.ObjectId(senderId),
        });
        res.status(OK).json(invitations);
    }
);

/**
 * Get invitations where the user is either the sender or receiver,
 * sorted by RSVP status and creation date
 */
export const getInvitationsByUser = catchErrors(
    async (req: Request, res: Response): Promise<void> => {
        const { userId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(userId)) {
            res.status(BAD_REQUEST).json({ error: "User ID is invalid" });
            return;
        }

        const invitations = await Invitation.aggregate([
            {
                $match: {
                    $or: [
                        { senderId: new mongoose.Types.ObjectId(userId) },
                        { receiverId: new mongoose.Types.ObjectId(userId) },
                    ],
                },
            },
            {
                $addFields: {
                    sortOrder: {
                        $switch: {
                            branches: [
                                {
                                    case: {
                                        $eq: [
                                            "$rsvpStatus",
                                            InvitationStatus.PENDING,
                                        ],
                                    },
                                    then: 0,
                                },
                                {
                                    case: {
                                        $eq: [
                                            "$rsvpStatus",
                                            InvitationStatus.ACCEPTED,
                                        ],
                                    },
                                    then: 1,
                                },
                                {
                                    case: {
                                        $eq: [
                                            "$rsvpStatus",
                                            InvitationStatus.DECLINED,
                                        ],
                                    },
                                    then: 2,
                                },
                            ],
                            default: 3,
                        },
                    },
                },
            },
            { $sort: { sortOrder: 1, createdAt: -1 } },
            {
                $lookup: {
                    from: "events",
                    localField: "event",
                    foreignField: "_id",
                    as: "event",
                },
            },
            {
                $unwind: {
                    path: "$event",
                    preserveNullAndEmptyArrays: true,
                },
            },
        ]);

        res.status(OK).json(invitations);
    }
);

/**
 * Get a single invitation by its ID
 */
export const getInvitationById = catchErrors(
    async (req: Request, res: Response): Promise<void> => {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            res.status(BAD_REQUEST).json({ error: "Invalid invitation ID" });
            return;
        }

        const invitation = await Invitation.findById(id).populate("event");
        if (!invitation) {
            res.status(NOT_FOUND).json({ error: "Invitation not found" });
            return;
        }

        res.status(OK).json(invitation);
    }
);

/**
 * Create a new invitation
 */
export const createInvitation = catchErrors(
    async (req: Request, res: Response): Promise<void> => {
        const { title, description, receiverId, event } = req.body;

        if (!title || !description || !receiverId) {
            res.status(BAD_REQUEST).json({
                error: "Title, description, and receiver ID are required",
            });
            return;
        }

        const sender = await UserModel.findById(req.userId);
        appAssert(sender, BAD_REQUEST, "Missing sender ID");

        const settings = await SettingService.getSettings();
        const maxInvitations = settings.maxInvitationsPerEvent;

        const currentInvitationsCount = await Invitation.countDocuments({
            event,
        });

        if (currentInvitationsCount >= maxInvitations) {
            res.status(BAD_REQUEST).json({
                error: `Cannot send more invitations. Max allowed per event is ${maxInvitations}`,
            });
            return;
        }

        const invitation = await Invitation.create({
            title,
            description,
            senderId: sender._id,
            receiverId,
            rsvpStatus: InvitationStatus.PENDING,
            event,
        });

        res.status(CREATED).json(invitation);
    }
);

/**
 * Respond to an invitation (accept or deny)
 */
export const respondToInvitation = catchErrors(
    async (req: Request, res: Response): Promise<void> => {
        const { invitationId, decision } = req.params;

        if (!mongoose.Types.ObjectId.isValid(invitationId)) {
            res.status(BAD_REQUEST).json({ error: "Invalid invitation ID" });
            return;
        }

        const invitation = await Invitation.findById(invitationId);
        appAssert(invitation, BAD_REQUEST, "Invitation not found");

        if (String(req.userId) !== String(invitation.receiverId)) {
            res.status(CONFLICT).json({
                error: "You must be the receiver of the invitation to respond to it.",
            });
            return;
        }

        const validDecisions = ["accept", "deny"];
        if (!validDecisions.includes(decision)) {
            res.status(BAD_REQUEST).json({
                error: "Decision must be 'accept' or 'deny'",
            });
            return;
        }

        const rsvpStatus =
            decision === InvitationStatus.ACCEPTED
                ? InvitationStatus.ACCEPTED
                : InvitationStatus.DECLINED;

        const updatedInvitation = await Invitation.findOneAndUpdate(
            { _id: invitationId },
            { rsvpStatus },
            { new: true }
        );

        if (!updatedInvitation) {
            res.status(NOT_FOUND).json({ error: "Invitation not found" });
            return;
        }

        res.status(OK).json({
            message: `Invitation ${rsvpStatus} successfully`,
            invitation: updatedInvitation,
        });
    }
);
