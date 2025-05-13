import { Types } from "mongoose";
import RequestModel from "@/models/joinRequest.model";
import UserModel from "@/models/users.model";
import EventModel from "@/models/events.model";
import appAssert from "@/utils/appAssert";
import { NOT_FOUND, BAD_REQUEST } from "@/constants/http";

interface CreateRequestData {
  event_id: Types.ObjectId;
  attendee_id: Types.ObjectId;
  status: string;
}

interface UpdateRequestData {
  status: string;
}

export default class RequestService {
  // Get all Requests
  static async getAllRequests() {
    const Requests = await RequestModel.find()
      .sort({ createdAt: -1 })
      .populate([
        // { path: "event_id" },
        { path: "attendee_id", select: "-password" },
      ]);

    appAssert(Requests.length > 0, NOT_FOUND, "No Requests found");

    return Requests;
  }

  // Get Request by ID
  static async getRequestById(id: string) {
    const Request = await RequestModel.findById(id).populate([
      // { path: "event_id" },
      { path: "attendee_id", select: "-password" },
    ]);

    appAssert(Request, NOT_FOUND, "Request not found");

    return Request;
  }

  // Get Request by eventID
  static async getRequestsByEventId(eventId: string) {
    const Requests = await RequestModel.find({ event_id: eventId })
      .sort({ createdAt: -1 })
      .populate([
        // { path: "event_id" },
        { path: "attendee_id", select: "-password" },
      ]);

    appAssert(Requests.length > 0, NOT_FOUND, "No Requests found for event");

    return Requests;
  }

    // Get Request by AttendeeID
    static async getRequestsByAttendeeId(AttendeeId: string) {
        const Requests = await RequestModel.find({ attendee_id: AttendeeId })
          .sort({ createdAt: -1 })
          .populate([
            // { path: "event_id" },
            { path: "attendee_id", select: "-password" },
          ]);
    
        appAssert(Requests.length > 0, NOT_FOUND, "No Requests found for attendee");
    
        return Requests;
      }

  // Create new Request
  static async createRequest(data: CreateRequestData) {
    appAssert(
      Types.ObjectId.isValid(data.event_id),
      BAD_REQUEST,
      "Invalid event ID"
    );

    const event = await EventModel.findById(data.event_id);
    appAssert(event, NOT_FOUND, "Event not found");

    // Prevent duplicate request
    const existing = await RequestModel.findOne({
      event_id: data.event_id,
      attendee_id: data.attendee_id,
      status: { $in: ["pending", "accepted"] },
    });
    appAssert(
      !existing,
      BAD_REQUEST,
      "Join request already exists or was accepted"
    );

    const newRequest = await RequestModel.create({
      event_id: data.event_id,
      attendee_id: data.attendee_id,
      status: data.status,
    });

    return newRequest;
  }

  // Update Request
  static async updateRequest(RequestId: string, updateData: UpdateRequestData) {
    appAssert(
      Types.ObjectId.isValid(RequestId),
      BAD_REQUEST,
      "Invalid Request ID"
    );
    const request = await RequestModel.findById(RequestId);
    appAssert(request, NOT_FOUND, "Request not found");

    const newRequest = await RequestModel.findByIdAndUpdate(
      RequestId,
      updateData,
      { new: true }
    );

    appAssert(newRequest, NOT_FOUND, "Request not found");

    // If accepted, add to event attendees
    // if (updateData.status === "accepted") {
    //   await EventModel.findByIdAndUpdate(request.event_id, {
    //     $addToSet: { attendees: request.attendee_id },
    //   });
    // }

    return newRequest;
  }
}
