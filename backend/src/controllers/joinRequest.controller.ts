import { Request, Response } from "express";
import catchError from "@/utils/catchErrors";
import JoinRequestService from "@/services/joinRequest.service";
import { OK, CREATED, BAD_REQUEST } from "@/constants/http";
import { InvitationStatus } from "@/enums/invitation.enums";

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
        const { event_id } = req.params;
        const joinRequests = await JoinRequestService.getRequestsByEventId(
            event_id
        );
        res.status(OK).json(joinRequests);
    }
);

/**
 * Get join requests by attendee ID
 */
export const getJoinRequestsByAttendeeId = catchError(
    async (req: Request, res: Response) => {
        const { attendee_id } = req.params;
        const joinRequests = await JoinRequestService.getRequestsByAttendeeId(
            attendee_id
        );
        res.status(OK).json(joinRequests);
    }
);

/**
 * Create a new join request
 */
export const createJoinRequest = catchError(
    async (req: Request, res: Response) => {
        const { event_id, attendee_id } = req.body;
        const newJoinRequest = await JoinRequestService.createRequest({
            event_id,
            attendee_id,
            status: InvitationStatus.PENDING,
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
            decision === InvitationStatus.ACCEPTED
                ? InvitationStatus.ACCEPTED
                : InvitationStatus.DECLINED;
        const updatedJoinRequest = await JoinRequestService.updateRequest(
            requestId,
            { status }
        );
        res.status(OK).json(updatedJoinRequest);
    }
);
