import { Request, Response } from "express";
import mongoose, { Types } from "mongoose";
import Invitation, { IInvitation } from "../models/invitation.model";
import UserModel from '../models/users.model'
import { BAD_REQUEST, CONFLICT, CREATED } from "../constants/http";
import appAssert from "../utils/appAssert";
import EventModel from "../models/events.model";
import { request } from "http";
import catchError from '../utils/catchErrors';



// GET all Invitations
export const getAllInvitation = catchError(
  async (req: Request, res: Response): Promise<void> => {
    try {
      const invitations = await Invitation.find({}).sort({ createdAt: -1 });
      res.status(200).json(invitations);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
);

//GET a Invitation by receiver ID
export const getInvitationByReceiver = catchError(
  async (req: Request, res: Response): Promise<void> => {
    const { receiverId1 } = req.params;
    if (!mongoose.Types.ObjectId.isValid(receiverId1)) {
      res.status(400).json({ error: 'id is invalid' });
    }
    try {
      const notificationsReceivers = await Invitation.findOne({
        receiverId: receiverId1,
      });
      res.status(200).json(notificationsReceivers);
      return;
    } catch (error: any) {
      res.status(500).json({ error: error.error.message });
    }
  }
   try {
    const notificationsRecievers = await Invitation.find({recieverId: receiverId1});
    res.status(200).json(notificationsRecievers);
    return;
   }catch(error: any){
      res.status(500).json({error: error.error.message})
   }
  
  }
//GET a Invitation by SenderID
export const getInvitationBySender = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const {senderID1} = req.params;
  if (!mongoose.Types.ObjectId.isValid(senderID1)){
    res.status(400).json({error: "id is invalid"})
  }
   try {
    const notificationsSenders = await Invitation.find({senderId: senderID1});
    res.status(200).json(notificationsSenders);
    return;
   }catch(error: any){
      res.status(500).json({error: error.error.message})
   }
}
//Get a Invitation by both the sender and the reciever (to be added)
// GET a single Invitation by ID
export const getInvitationByID = catchError(
  async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ error: 'Invalid invitation ID' });
      return;
    }

    try {
      const invitation = await Invitation.findById(id);
      if (!invitation) {
        res.status(404).json({ error: 'Invitation not found' });
        return;
      }
      res.status(200).json(invitation);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
);

// POST a new Invitation
export const createInvitation = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { title, description, recieverId, event } = req.body;
  if (!title || !description || !recieverId) {
    res
      .status(400)
      .json({
        error: "Title and description and the reciever id are required",
      });
      return;
    }
    try {
      const sender = await UserModel.findById(req.userId);
      appAssert(sender, BAD_REQUEST, 'Missing sender ID');
      const invitation: IInvitation = await Invitation.create({
        title,
        description,
        senderId: sender._id,
        receiverId,
        rsvpStatus: false,
        event: eventID,
      });
      res.status(CREATED).json(invitation);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
  try {
    
    const sender = await UserModel.findById(req.userId);
    appAssert(sender, BAD_REQUEST, "Missing sender ID");
    const findevent = await EventModel.findById(event);
    appAssert(findevent, BAD_REQUEST, "Missing event ID");

    const invitation: IInvitation = await Invitation.create({
      title,
      description,
      senderId: sender._id,
      recieverId,
      rsvpStatus: false,
      event: findevent._id,
    });
    res.status(CREATED).json(invitation);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

//Response to the invitation function (for private event)

export const responseToInvitation = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const {invitationId, decision } = req.params;

  // Validate input
  if (!mongoose.Types.ObjectId.isValid(invitationId)) {
    res.status(BAD_REQUEST).json({ error: "Invalid invitationId" });
    return;
  }

  // Confirm user making the request is the actual receiver
  const invitationObj = await Invitation.findById(invitationId);
  appAssert(invitationObj, BAD_REQUEST, "Receiver not found");

  if (String(req.userId) !== String(invitationObj.recieverId)) {

    res.status(CONFLICT).json({
      error: "You must be the receiver of the invitation to respond to it.",
    });
    return;
  }

  // Validate decision
  const acceptedDecisions = ["accept", "deny"];
  if (!acceptedDecisions.includes(decision)) {
    res.status(BAD_REQUEST).json({ error: "Decision must be 'accept' or 'deny'" });
    return;
  }
  try {
    const updatedInvitation = await Invitation.findOneAndUpdate(
      {
        _id: invitationId
      },
      { rsvpStatus: decision === "accept" },
      { new: true }
    );    

    if (!updatedInvitation) {
      res.status(404).json({ error: "Invitation not found" });
      return;
    }

    // Confirm user making the request is the actual receiver
    const receiverObj = await UserModel.findById(receiverId);
    appAssert(receiverObj, BAD_REQUEST, 'Receiver not found');

    if (String(req.userId) !== String(receiverObj._id)) {
      res.status(CONFLICT).json({
        error: 'You must be the receiver of the invitation to respond to it.',
      });
      return;
    }

    // Validate decision
    const acceptedDecisions = ['accept', 'deny'];
    if (!acceptedDecisions.includes(decision)) {
      res
        .status(BAD_REQUEST)
        .json({ error: "Decision must be 'accept' or 'deny'" });
      return;
    }

    try {
      const updatedInvitation = await Invitation.findOneAndUpdate(
        { receiverId, event: eventID },
        { rsvpStatus: decision === 'accept' },
        { new: true }
      );

      if (!updatedInvitation) {
        res.status(404).json({ error: 'Invitation not found' });
        return;
      }

      res.status(200).json({
        message: `Invitation ${
          decision === 'accept' ? 'accepted' : 'declined'
        } successfully`,
        invitation: updatedInvitation,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
);
