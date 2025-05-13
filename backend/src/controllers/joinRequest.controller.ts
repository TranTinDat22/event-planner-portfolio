import { Request, Response } from "express";
import catchError from "@/utils/catchErrors";
import RequestService from "@/services/joinRequest.service";
import { OK, CREATED, BAD_REQUEST } from "@/constants/http";
import { Types } from "mongoose";

// Get all Requests
export const getAllRequests = catchError(
  async (req: Request, res: Response) => {
    const Requests = await RequestService.getAllRequests();
    res.status(OK).json(Requests);
  }
);

// Get Request by id
export const getRequestById = catchError(
  async (req: Request, res: Response) => {
    const { id } = req.params;

    const Requests = await RequestService.getRequestById(id);
    res.status(OK).json(Requests);
  }
);

// Get Requests by eventId
export const getRequestsByEventId = catchError(
  async (req: Request, res: Response) => {
    const { event_id } = req.params;
    const Requests = await RequestService.getRequestsByEventId(event_id);
    res.status(OK).json(Requests);
  }
);

// Get Requests by AttendeeId
export const getRequestsByAttendeeId = catchError(
    async (req: Request, res: Response) => {
      const { attendee_id } = req.params;
      const Requests = await RequestService.getRequestsByAttendeeId(attendee_id);
      res.status(OK).json(Requests);
    }
  );

// Create new Request
export const createRequest = catchError(async (req: Request, res: Response) => {
  const { event_id, attendee_id } = req.body;
  const newRequest = await RequestService.createRequest({
    event_id,
    attendee_id,
    status: "pending",
  });
  res.status(CREATED).json(newRequest);
});

// Respond to a Request (Accept or Deny)
export const responseToRequest = catchError(
  async (req: Request, res: Response) => {
    const { requestId, decision } = req.params;

    if (!["accept", "deny"].includes(decision)) {
      return res
        .status(BAD_REQUEST)
        .json({ error: "Decision must be 'accept' or 'deny'" });
    }

    const status = decision === "accept" ? "accepted" : "declined";
    const updatedRequest = await RequestService.updateRequest(requestId, {
      status,
    });
    res.status(OK).json(updatedRequest);
  }
);
