import { Invitation } from "@/types/invitationTypes";
import { RequestType } from "@/types/requestTypes";
import { groupsApi, requestsApi } from "@/constants/api";
import React, { useState, useEffect } from "react";
import { navigate } from "@/helpers/navigate";

interface AttendeeProps {
  eventType: string;
  invitations: Invitation[];
  requests?: RequestType[];
}

const AttendeeTable: React.FC<AttendeeProps> = ({
  eventType,
  invitations,
  requests,
}) => {
  const [localRequests, setLocalRequests] = useState<RequestType[]>(
    requests || []
  );

  useEffect(() => {
    setLocalRequests(requests || []);
  }, [requests]);

  // Step 1: Build a set of already-invited user IDs from the invitations
  const invitationUserIds = new Set(
    invitations.map((inv) => inv.receiverId._id)
  );

  // Step 2: Filter to get only the latest request per attendee
  const latestRequestsMap = new Map<string, RequestType>();

  localRequests.forEach((req) => {
    const userId = req.attendee_id._id;
    const existing = latestRequestsMap.get(userId);

    if (
      !existing ||
      new Date(req.updatedAt || req.createdAt).getTime() >
        new Date(existing.updatedAt || existing.createdAt).getTime()
    ) {
      latestRequestsMap.set(userId, req);
    }
  });

  const uniqueRequests = Array.from(latestRequestsMap.values());

  const handleRSVP = async (
    decision: "accept" | "deny",
    request: RequestType
  ) => {
    try {
      await requestsApi.patch(
        `/${request._id}/${decision}`,
        {},
        { withCredentials: true }
      );

      if (decision === "accept") {
        try {
          const response = await groupsApi.post(
            "/add-user",
            {
              event_id: request.event_id,
              user_id: request.attendee_id._id,
            },
            { withCredentials: true }
          );
          console.log("User added to group:", response.data);
        } catch (err: any) {
          console.error("Failed to add user to group", err);
        }
      }

      // ✅ Update localRequests state
      setLocalRequests((prev) =>
        prev.map((r) =>
          r._id === request._id
            ? { ...r, status: decision === "accept" ? "accepted" : "declined" }
            : r
        )
      );

      alert(
        `You have ${
          decision === "accept" ? "accepted" : "declined"
        } the request.`
      );
    } catch (error) {
      console.error("RSVP failed:", error);
      alert("Something went wrong while submitting your RSVP.");
    }
  };

  return (
    <>
      {eventType == "Public" ? (
        <div className="w-[90vw] max-w-full bg-white rounded-2xl shadow-md border border-cyan-500 p-4 sm:p-6 overflow-x-auto">
          {/* Header */}
          <div className="mb-4">
            <div className="text-cyan-500 text-xl sm:text-2xl font-bold">
              Attendee List
            </div>
          </div>

          {/* Table */}
          <div className="min-w-[600px]">
            <table className="w-full table-fixed border-collapse">
              <thead>
                <tr className="bg-white border-b border-zinc-300">
                  <th className="text-left text-zinc-500 py-2 sm:py-3 text-sm sm:text-base">
                    Name
                  </th>
                  <th className="text-left text-zinc-500 py-2 sm:py-3 text-sm sm:text-base">
                    Email
                  </th>
                  <th className="text-left text-zinc-500 py-2 sm:py-3 text-sm sm:text-base">
                    Status
                  </th>
                  <th className="text-left text-zinc-500 py-2 sm:py-3 text-sm sm:text-base">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {invitations.length > 0 ? (
                  invitations.map((invitation) => (
                    <tr
                      key={invitation.receiverId._id}
                      className="border-b border-zinc-300"
                    >
                      <td className="text-black font-bold py-3 sm:py-4 align-middle text-sm sm:text-base">
                        {invitation.receiverId.username}
                      </td>
                      <td className="text-zinc-600 py-3 sm:py-4 align-middle text-sm sm:text-base">
                        {invitation.receiverId.email}
                      </td>
                      <td className="py-3 sm:py-4 align-middle">
                        {/* Invitation's status tag */}
                        {invitation.rsvpStatus === "pending" && (
                          <div className="h-8 sm:h-10 px-2 sm:px-3 bg-orange-100 rounded-full inline-flex items-center justify-center gap-2">
                            <div className="text-amber-500 text-sm sm:text-base leading-tight">
                              Pending
                            </div>
                          </div>
                        )}
                        {invitation.rsvpStatus === "accepted" && (
                          <div className="h-8 sm:h-10 px-2 sm:px-3 bg-green-100 rounded-full inline-flex items-center justify-center gap-2">
                            <div className="text-green-500 text-sm sm:text-base leading-tight">
                              Accepted
                            </div>
                          </div>
                        )}
                        {invitation.rsvpStatus === "declined" && (
                          <div className="h-8 sm:h-10 px-2 sm:px-3 bg-red-100 rounded-full inline-flex items-center justify-center gap-2">
                            <div className="text-red-500 text-sm sm:text-base leading-tight">
                              Declined
                            </div>
                          </div>
                        )}
                      </td>
                      <td className="py-3 sm:py-4 align-middle">
                        {/* {invitation.rsvpStatus === "accepted" && (
                          <button
                            onClick={() => console.log("delete")}
                            className="cursor-pointer bg-rose-50 rounded-xl px-3 sm:px-4 py-1.5 sm:py-2"
                          >
                            <div className="text-red-500 text-sm sm:text-lg font-sans">
                              Delete Attendee
                            </div>
                          </button>
                        )} */}
                        {invitation.rsvpStatus === "pending" && (
                          <button
                            onClick={() =>
                              console.log(
                                "Send reminder to receiver to response the invitation"
                              )
                            }
                            className="cursor-pointer bg-white outline-1 outline-cyan-500 rounded-xl px-3 sm:px-4 py-1.5 sm:py-2"
                          >
                            <div className="text-cyan-500 text-sm sm:text-lg font-sans">
                              Send Reminder
                            </div>
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="text-center py-4">
                      <div className="text-zinc-500 italic">
                        &lt;You have not sent any invitations&gt;
                      </div>
                    </td>
                  </tr>
                )}
                {uniqueRequests && uniqueRequests.length > 0 ? (
                  uniqueRequests
                    .filter(
                      (request) =>
                        !invitationUserIds.has(request.attendee_id._id)
                    )
                    .map((request) => (
                      <tr
                        key={request.attendee_id._id}
                        className="border-b border-zinc-300"
                      >
                        <td className="text-black font-bold py-3 sm:py-4 align-middle text-sm sm:text-base">
                          {request.attendee_id.username}
                        </td>
                        <td className="text-zinc-600 py-3 sm:py-4 align-middle text-sm sm:text-base">
                          {request.attendee_id.email}
                        </td>
                        <td className="py-3 sm:py-4 align-middle">
                          {/* Invitation's status tag */}
                          {request.status === "pending" && (
                            <div className="h-8 sm:h-10 px-2 sm:px-3 bg-orange-100 rounded-full inline-flex items-center justify-center gap-2">
                              <div className="text-amber-500 text-sm sm:text-base leading-tight">
                                Requesting
                              </div>
                            </div>
                          )}
                          {request.status === "accepted" && (
                            <div className="h-8 sm:h-10 px-2 sm:px-3 bg-green-100 rounded-full inline-flex items-center justify-center gap-2">
                              <div className="text-green-500 text-sm sm:text-base leading-tight">
                                Accepted
                              </div>
                            </div>
                          )}
                          {request.status === "declined" && (
                            <div className="h-8 sm:h-10 px-2 sm:px-3 bg-red-100 rounded-full inline-flex items-center justify-center gap-2">
                              <div className="text-red-500 text-sm sm:text-base leading-tight">
                                Declined
                              </div>
                            </div>
                          )}
                        </td>
                        <td className="py-3 sm:py-4 align-middle">
                          {/* {request.status === "accepted" && (
                          <button
                            onClick={() => console.log("delete")}
                            className="cursor-pointer bg-rose-50 rounded-xl px-3 sm:px-4 py-1.5 sm:py-2"
                          >
                            <div className="text-red-500 text-sm sm:text-lg font-sans">
                              Delete Attendee
                            </div>
                          </button>
                        )} */}
                          {request.status === "pending" && (
                            <div className="flex flex-row gap-2">
                              <button
                                onClick={() => handleRSVP("accept", request)}
                                className="cursor-pointer bg-green-500 rounded-xl px-3 sm:px-4 py-1.5 sm:py-2"
                              >
                                <div className="text-white text-sm sm:text-lg font-sans">
                                  Accept
                                </div>
                              </button>
                              <button
                                onClick={() => handleRSVP("deny", request)}
                                className="cursor-pointer bg-red-500 rounded-xl px-3 sm:px-4 py-1.5 sm:py-2"
                              >
                                <div className="text-white text-sm sm:text-lg font-sans">
                                  Decline
                                </div>
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))
                ) : (
                  <tr>
                    <td colSpan={3} className="text-center py-4">
                      <div className="text-zinc-500 italic">
                        &lt;You have not received any requests&gt;
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="w-[90vw] max-w-full bg-white rounded-2xl shadow-md border border-cyan-500 p-4 sm:p-6 overflow-x-auto">
          {/* Header */}
          <div className="mb-4">
            <div className="text-cyan-500 text-xl sm:text-2xl font-bold">
              Attendee List
            </div>
          </div>

          {/* Table */}
          <div className="min-w-[600px]">
            <table className="w-full table-fixed border-collapse">
              <thead>
                <tr className="bg-white border-b border-zinc-300">
                  <th className="text-left text-zinc-500 py-2 sm:py-3 text-sm sm:text-base">
                    Name
                  </th>
                  <th className="text-left text-zinc-500 py-2 sm:py-3 text-sm sm:text-base">
                    Email
                  </th>
                  <th className="text-left text-zinc-500 py-2 sm:py-3 text-sm sm:text-base">
                    Status
                  </th>
                  <th className="text-left text-zinc-500 py-2 sm:py-3 text-sm sm:text-base">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {invitations.length > 0 ? (
                  invitations.map((invitation) => (
                    <tr
                      key={invitation.receiverId._id}
                      className="border-b border-zinc-300"
                    >
                      <td className="text-black font-bold py-3 sm:py-4 align-middle text-sm sm:text-base">
                        {invitation.receiverId.username}
                      </td>
                      <td className="text-zinc-600 py-3 sm:py-4 align-middle text-sm sm:text-base">
                        {invitation.receiverId.email}
                      </td>
                      <td className="py-3 sm:py-4 align-middle">
                        {/* Invitation's status tag */}
                        {invitation.rsvpStatus === "pending" && (
                          <div className="h-8 sm:h-10 px-2 sm:px-3 bg-orange-100 rounded-full inline-flex items-center justify-center gap-2">
                            <div className="text-amber-500 text-sm sm:text-base leading-tight">
                              Pending
                            </div>
                          </div>
                        )}
                        {invitation.rsvpStatus === "accepted" && (
                          <div className="h-8 sm:h-10 px-2 sm:px-3 bg-green-100 rounded-full inline-flex items-center justify-center gap-2">
                            <div className="text-green-500 text-sm sm:text-base leading-tight">
                              Accepted
                            </div>
                          </div>
                        )}
                        {invitation.rsvpStatus === "declined" && (
                          <div className="h-8 sm:h-10 px-2 sm:px-3 bg-red-100 rounded-full inline-flex items-center justify-center gap-2">
                            <div className="text-red-500 text-sm sm:text-base leading-tight">
                              Declined
                            </div>
                          </div>
                        )}
                      </td>
                      <td className="py-3 sm:py-4 align-middle">
                        {/* {invitation.rsvpStatus === "accepted" && (
                          <button
                            onClick={() => console.log("delete")}
                            className="cursor-pointer bg-rose-50 rounded-xl px-3 sm:px-4 py-1.5 sm:py-2"
                          >
                            <div className="text-red-500 text-sm sm:text-lg font-sans">
                              Delete Attendee
                            </div>
                          </button>
                        )} */}
                        {invitation.rsvpStatus === "pending" && (
                          <button
                            onClick={() =>
                              console.log(
                                "Send reminder to receiver to response the invitation"
                              )
                            }
                            className="cursor-pointer bg-white outline-1 outline-cyan-500 rounded-xl px-3 sm:px-4 py-1.5 sm:py-2"
                          >
                            <div className="text-cyan-500 text-sm sm:text-lg font-sans">
                              Send Reminder
                            </div>
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="text-center py-4">
                      <div className="text-zinc-500 italic">
                        &lt;You have not sent any invitations&gt;
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
};

export default AttendeeTable;
