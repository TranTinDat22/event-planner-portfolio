import { Types } from "mongoose";
import RequestModel from "@/models/joinRequest.model";
import EventModel from "@/models/events.model";
import appAssert from "@/utils/appAssert";
import { NOT_FOUND, BAD_REQUEST } from "@/constants/http";
import { RequestStatus } from "@/enums/request.enums";

/**
 * Data required to create a join request.
 */
interface CreateRequestData {
    event_id: Types.ObjectId;
    attendee_id: Types.ObjectId;
    status: string;
}

/**
 * Data required to update a join request.
 */
interface UpdateRequestData {
    status: string;
}

/**
 * Service class for managing join requests.
 */
export default class JoinRequestService {
    /**
     * Get all join requests.
     */
    static async getAllRequests() {
        const requests = await RequestModel.find()
            .sort({ createdAt: -1 })
            .populate([
                // { path: "event_id" },
                { path: "attendee_id", select: "-password" },
            ]);

        appAssert(requests.length > 0, NOT_FOUND, "No requests found");

        return requests;
    }

    /**
     * Get a join request by its ID.
     * @param id Request ID
     */
    static async getRequestById(id: string) {
        const request = await RequestModel.findById(id).populate([
            // { path: "event_id" },
            { path: "attendee_id", select: "-password" },
        ]);

        appAssert(request, NOT_FOUND, "Request not found");

        return request;
    }

    /**
     * Get all join requests for a specific event.
     * @param eventId Event ID
     */
    static async getRequestsByEventId(eventId: string) {
        const requests = await RequestModel.find({ event_id: eventId })
            .sort({ createdAt: -1 })
            .populate([
                // { path: "event_id" },
                { path: "attendee_id", select: "-password" },
            ]);

        appAssert(
            requests.length > 0,
            NOT_FOUND,
            "No requests found for event"
        );

        return requests;
    }

    /**
     * Get all join requests for a specific attendee.
     * @param attendeeId Attendee ID
     */
    static async getRequestsByAttendeeId(attendeeId: string) {
        const requests = await RequestModel.find({ attendee_id: attendeeId })
            .sort({ createdAt: -1 })
            .populate([
                // { path: "event_id" },
                { path: "attendee_id", select: "-password" },
            ]);

        appAssert(
            requests.length > 0,
            NOT_FOUND,
            "No requests found for attendee"
        );

        return requests;
    }

    /**
     * Create a new join request.
     * @param data Request data
     */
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
            status: { $in: [RequestStatus.PENDING, RequestStatus.ACCEPTED] },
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

    /**
     * Update a join request.
     * @param requestId Request ID
     * @param updateData Data to update
     */
    static async updateRequest(
        requestId: string,
        updateData: UpdateRequestData
    ) {
        appAssert(
            Types.ObjectId.isValid(requestId),
            BAD_REQUEST,
            "Invalid request ID"
        );

        const request = await RequestModel.findById(requestId);
        appAssert(request, NOT_FOUND, "Request not found");

        const updatedRequest = await RequestModel.findByIdAndUpdate(
            requestId,
            updateData,
            { new: true }
        );

        appAssert(updatedRequest, NOT_FOUND, "Request not found");

        // If accepted, add attendee to event's attendees list
        // if (updateData.status === RequestStatus.ACCEPTED) {
        //     await EventModel.findByIdAndUpdate(request.event_id, {
        //         $addToSet: { attendees: request.attendee_id },
        //     });
        // }

        return updatedRequest;
    }
}
