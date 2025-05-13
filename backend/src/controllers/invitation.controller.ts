import { Request, Response } from "express";
import mongoose, { Types } from "mongoose";
import Invitation, { IInvitation } from "@/models/invitation.model";
import UserModel from "@/models/users.model";
import { BAD_REQUEST, CONFLICT, CREATED } from "@/constants/http";
import appAssert from "@/utils/appAssert";
import { request } from "http";
import EventModel from "@/models/events.model";
import SettingService from "@/services/setting.service";

// GET all Invitations
// GET all Invitations (Filtered by RSVP Status)
export const getAllInvitation = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const validStatuses = ["pending", "accepted", "declined"];
    const invitations = await Invitation.find({
      rsvpStatus: { $in: validStatuses },
    }).sort({ createdAt: -1 });

    res.status(200).json(invitations);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};


//GET a Invitation by EventIdID
export const getInvitationByEventId= async (
  req: Request,
  res: Response
): Promise<void> => {
  const { eventId } = req.params;
  if (!mongoose.Types.ObjectId.isValid(eventId)) {
    res.status(400).json({ error: "Event ID is invalid" });
    return;
  }
  try {
    const notificationsEventId = await Invitation.find({
      event: new mongoose.Types.ObjectId(eventId),
      rsvpStatus: { $ne: "notification" }, // Exclude this RSVP type
    }).sort({ createdAt: -1 })
    .populate([
      { path: "event", select: "title" },
      {
        path: "receiverId",
        select: "-password",
    }]);
    res.status(200).json(notificationsEventId);
    return;
  } catch (error: any) {
    res.status(500).json({ error: error.error.message });
  }
};

// GET Invitations by receiver ID (excluding RSVP "notification")
export const getInvitationByReceiver = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { receiverId1 } = req.params;

  if (!mongoose.Types.ObjectId.isValid(receiverId1)) {
    res.status(400).json({ error: "id is invalid" });
    return;
  }

  try {
    const notificationsReceivers = await Invitation.find({
      receiverId: new mongoose.Types.ObjectId(receiverId1),
      rsvpStatus: { $ne: "notification" }, // Exclude this RSVP type
    });
    res.status(200).json(notificationsReceivers);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};


//GET a Invitation by SenderID
export const getInvitationBySender = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { SenderID1 } = req.params;
  if (!mongoose.Types.ObjectId.isValid(SenderID1)) {
    res.status(400).json({ error: "id is invalid" });
  }
  try {
    const notificationsSenders = await Invitation.find({ senderId: SenderID1 });
    res.status(200).json(notificationsSenders);
    return;
  } catch (error: any) {
    res.status(500).json({ error: error.error.message });
  }
};

//Get a Invitation by both the sender and the receiver (to be added)
export const getInvitationByUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { userId } = req.params;
  const validStatuses = ["pending", "accepted", "declined"];

  if (!mongoose.Types.ObjectId.isValid(userId)) {
    res.status(400).json({ error: "id is invalid" });
  }
  try {
    const notificationsSenders = await Invitation.find({
      $or: [
        { senderId: new mongoose.Types.ObjectId(userId) , rsvpStatus: {$in: validStatuses}},
        { receiverId: new mongoose.Types.ObjectId(userId) , rsvpStatus: {$in :validStatuses}},
      ],
      rsvpStatus: { $ne: "notification" }, // Exclude this RSVP type
    }).sort({ createdAt: -1 }).populate("event");;
    res.status(200).json(notificationsSenders);
    return;
  } catch (error: any) {
    res.status(500).json({ error: error.error.message });
  }
};


// GET a single Invitation by ID
export const getInvitationByID = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400).json({ error: "Invalid invitation ID" });
    return;
  }

  try {
    const invitation = await Invitation.findById(id).populate("event");
    if (!invitation) {
      res.status(404).json({ error: "Invitation not found" });
      return;
    }
    res.status(200).json(invitation);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// POST a new Invitation
export const createInvitation = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { title, description, receiverId, event } = req.body;
  if (!title || !description || !receiverId) {
    res.status(400).json({
      error: "Title and description and the receiver id are required",
    });
    return;
  }
  try {
    const sender = await UserModel.findById(req.userId);
    appAssert(sender, BAD_REQUEST, "Missing sender ID");
     // Get the maximum number of invitations allowed per event
    const settings = await SettingService.getSettings();
    const maxInvitations = settings.maxInvitationsPerEvent;

    // Count existing invitations for the event
    const currentInvitationsCount = await Invitation.countDocuments({ event });

    if (currentInvitationsCount >= maxInvitations) {
      res.status(400).json({
        error: `Cannot send more invitations. Max allowed per event is ${maxInvitations}`,
      });
      return;
    }
    const invitation: IInvitation = await Invitation.create({
      title,
      description,
      senderId: sender._id,
      receiverId,
      rsvpStatus: "pending",
      event: event,
    });
    res.status(CREATED).json(invitation);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

//Response to the invitation function (for private event)

export const responseToInvitation = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { invitationId, decision } = req.params;

  // Validate input
  if (!mongoose.Types.ObjectId.isValid(invitationId)) {
    res.status(BAD_REQUEST).json({ error: "Invalid invitaiton ID" });
    return;
  }

  // Confirm user making the request is the actual receiver
  const invitationObj = await Invitation.findById(invitationId);
  appAssert(invitationObj, BAD_REQUEST, "Receiver not found");

  if (String(req.userId) !== String(invitationObj.receiverId)) {
    res.status(CONFLICT).json({
      error: "You must be the receiver of the invitation to respond to it.",
    });
    return;
  }

  // Validate decision
  const acceptedDecisions = ["accept", "deny"];
  const rsvpStatus = decision === "accept" ? "accepted" : "declined";
  if (!acceptedDecisions.includes(decision)) {
    res
      .status(BAD_REQUEST)
      .json({ error: "Decision must be 'accept' or 'deny'" });
    return;
  }

  try {
    const updatedInvitation = await Invitation.findOneAndUpdate(
      {
        _id: invitationId,
      },
      { rsvpStatus: rsvpStatus },
      { new: true }
    );

    if (!updatedInvitation) {
      res.status(404).json({ error: "Invitation not found" });
      return;
    }

    res.status(200).json({
      message: `Invitation ${
        decision === "accept" ? "accepted" : "declined"
      } successfully`,
      invitation: updatedInvitation,
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
// create an notification (modified the invitation)
export const createNotification = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { title, description, receiverId, event } = req.body;
  if (!title || !description || !receiverId ) {
    res.status(400).json({
      error: "Title and description and the receiver id are required",
    });
    return;
  }
  try {
    const sender = await UserModel.findById(req.userId);
    appAssert(sender, BAD_REQUEST, "Missing sender ID");
    const invitation: IInvitation = await Invitation.create({
      title,
      description,
      senderId: sender._id,
      receiverId,
      rsvpStatus: "notification",
      event: event,
    });
    res.status(CREATED).json(invitation);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getNotificationByUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { userId } = req.params;
  if (!mongoose.Types.ObjectId.isValid(userId)) {
    res.status(400).json({ error: "id is invalid" });
  }
  try {
    const notificationsSenders = await Invitation.find({
      $or: [
        { senderId: new mongoose.Types.ObjectId(userId),
          rsvpStatus: "notification"
         },
        { receiverId: new mongoose.Types.ObjectId(userId),
          rsvpStatus: "notification"
         },
        
      ],
    }).sort({ createdAt: -1 }).populate("event");;
    res.status(200).json(notificationsSenders);
    return;
  } catch (error: any) {
    res.status(500).json({ error: error.error.message });
  }
};