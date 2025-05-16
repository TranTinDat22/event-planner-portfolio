import { Request, Response } from "express";
import catchError from "@/utils/catchErrors";
import JoinRequestService from "@/services/joinRequest.service";
import { OK, CREATED, BAD_REQUEST } from "@/constants/http";
import { InvitationStatus } from "@/enums/invitation.enums";
import { RequestStatus } from "@/enums/request.enums";

/**
 * Get all join requests
 */
export const getAllJoinRequests = catchError(
  async (req: Request, res: Response) => {
    const joinRequests = await JoinRequestService.getAllRequests();
    res.status(OK).json(joinRequests);
  }
);

/**
 * Get a join request by its ID
 */
export const getJoinRequestById = catchError(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const joinRequest = await JoinRequestService.getRequestById(id);
    res.status(OK).json(joinRequest);
  }
);

/**
 * Get join requests by event ID
 */
export const getJoinRequestsByEventId = catchError(
  async (req: Request, res: Response) => {
    const { eventId } = req.params;
    const joinRequests = await JoinRequestService.getRequestsByEventId(eventId);
    res.status(OK).json(joinRequests);
  }
);

/**
 * Get join requests by attendee ID
 */
export const getJoinRequestsByAttendeeId = catchError(
  async (req: Request, res: Response) => {
    const { attendeeId } = req.params;
    const joinRequests = await JoinRequestService.getRequestsByAttendeeId(
      attendeeId
    );
    res.status(OK).json(joinRequests);
  }
);

/**
 * Create a new join request
 */
export const createJoinRequest = catchError(
  async (req: Request, res: Response) => {
    const { eventId, attendeeId } = req.body;
    const newJoinRequest = await JoinRequestService.createRequest({
      eventId,
      attendeeId,
      status: RequestStatus.PENDING,
    });
    res.status(CREATED).json(newJoinRequest);
  }
);

/**
 * Respond to a join request (accept or deny)
 */
export const respondToJoinRequest = catchError(
  async (req: Request, res: Response) => {
    const { requestId, decision } = req.params;

    if (!["accept", "deny"].includes(decision)) {
      res.status(BAD_REQUEST).json({
        error: "Decision must be 'accept' or 'deny'",
      });
      return;
    }

    const status =
      decision === "accept"
        ? RequestStatus.ACCEPTED
        : RequestStatus.DECLINED;
    const updatedJoinRequest = await JoinRequestService.updateRequest(
      requestId,
      { status }
    );
    res.status(OK).json(updatedJoinRequest);
  }
);
