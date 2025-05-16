import React from "react";
import { Invitation } from "@/types/invitationTypes";
import { RequestType } from "@/types/requestTypes";
import { notificationApi } from "@/constants/api";

interface AttendeeProps {
  eventType: string;
  invitations: Invitation[];
  requests?: RequestType[];
  onRSVPStatusChange?: (
    requestId: string,
    decision: "accept" | "deny",
    userId: string
  ) => void;
}

const AttendeeTable: React.FC<AttendeeProps> = ({
  eventType,
  invitations,
  requests = [],
  onRSVPStatusChange,
}) => {
  const invitationUserIds = new Set(
    invitations.map((inv) => inv.receiverId._id)
  );

  const latestRequestsMap = new Map<string, RequestType>();
  requests.forEach((req) => {
    const userId = req.attendeeId._id;
    const existing = latestRequestsMap.get(userId);
    const currentTime = new Date(req.updatedAt || req.createdAt).getTime();
    const existingTime = existing
      ? new Date(existing.updatedAt || existing.createdAt).getTime()
      : 0;

    if (!existing || currentTime > existingTime) {
      latestRequestsMap.set(userId, req);
    }
  });

  const uniqueRequests = Array.from(latestRequestsMap.values());
  // const uninvitedRequests = uniqueRequests.filter(req => !invitationUserIds.has(req.attendeeId._id));

  const handleSendReminder = async (
    userId: string,
    username: string,
    eventId: string,
    eventTitle: string
  ) => {
    try {
      console.log(`Preparing to send reminder to ${username}`);

      const payload = {
        title: "Event RSVP Reminder",
        description: `You're invited to "${eventTitle}". Please respond to the invitation.`,
        receiverId: userId,
        event: eventId,
      };

      console.log("Sending payload:", payload);

      // ✅ Use notificationApi instead of invitationsApi
      const res = await notificationApi.post("/reminder", payload, {
        withCredentials: true,
      });

      console.log(`Reminder sent to ${username}. Status:`, res.status);
      alert(`Reminder sent to ${username}`);
    } catch (error: any) {
      console.error(
        `Failed to send reminder to ${username}:`,
        error.response?.data || error.message
      );
      alert(`Failed to send reminder to ${username}`);
    }
  };

  return (
    <div className="w-[90vw] max-w-full bg-white rounded-2xl shadow-md border border-cyan-500 p-4 sm:p-6 overflow-x-auto">
      <div className="mb-4">
        <h2 className="text-cyan-500 text-xl sm:text-2xl font-bold">
          Attendee List
        </h2>
      </div>

      <div className="min-w-[600px]">
        <table className="w-full table-fixed border-collapse">
          <thead>
            <tr className="bg-white border-b border-zinc-300">
              <th className="text-left text-zinc-500 py-2 text-sm">Name</th>
              <th className="text-left text-zinc-500 py-2 text-sm">Email</th>
              <th className="text-left text-zinc-500 py-2 text-sm">Status</th>
              {eventType === "Public" && (
                <th className="text-left text-zinc-500 py-2 text-sm">Type</th>
              )}
              <th className="text-left text-zinc-500 py-2 text-sm">Action</th>
            </tr>
          </thead>
          {eventType == "Public" ? (
            <tbody>
              {invitations.length > 0 ? (
                invitations.map((invitation) => (
                  <tr
                    key={invitation.receiverId._id}
                    className="border-b border-zinc-300"
                  >
                    <td className="text-black font-bold py-3 text-sm">
                      {invitation.receiverId.username}
                    </td>
                    <td className="text-zinc-600 py-3 text-sm">
                      {invitation.receiverId.email}
                    </td>
                    <td className="py-3">
                      {invitation.rsvpStatus === "pending" && (
                        <span className="bg-orange-100 text-amber-500 text-sm px-3 py-1 rounded-full">
                          Pending
                        </span>
                      )}
                      {invitation.rsvpStatus === "accepted" && (
                        <span className="bg-green-100 text-green-500 text-sm px-3 py-1 rounded-full">
                          Accepted
                        </span>
                      )}
                      {invitation.rsvpStatus === "declined" && (
                        <span className="bg-red-100 text-red-500 text-sm px-3 py-1 rounded-full">
                          Declined
                        </span>
                      )}
                    </td>
                    <td className="text-zinc-600 py-3 text-sm">Invitation</td>
                    <td className="py-3">
                      {invitation.rsvpStatus === "pending" && (
                        <button
                          onClick={() =>
                            handleSendReminder(
                              invitation.receiverId._id,
                              invitation.receiverId.username,
                              invitation.event._id, // You may need to pass this in props
                              invitation.event.title // You may need to pass this in props
                            )
                          }
                          className="bg-white border border-cyan-500 text-cyan-500 text-sm px-4 py-1.5 rounded-xl"
                        >
                          Send Reminder
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="text-center py-4 text-zinc-500 italic"
                  >
                    &lt;You have not sent any invitations&gt;
                  </td>
                </tr>
              )}

              {uniqueRequests.length > 0 ? (
                uniqueRequests.map((request) => (
                  <tr
                    key={request.attendeeId._id}
                    className="border-b border-zinc-300"
                  >
                    <td className="text-black font-bold py-3 text-sm">
                      {request.attendeeId.username}
                    </td>
                    <td className="text-zinc-600 py-3 text-sm">
                      {request.attendeeId.email}
                    </td>
                    <td className="py-3">
                      {request.status === "pending" && (
                        <span className="bg-orange-100 text-amber-500 text-sm px-3 py-1 rounded-full">
                          Requesting
                        </span>
                      )}
                      {request.status === "accepted" && (
                        <span className="bg-green-100 text-green-500 text-sm px-3 py-1 rounded-full">
                          Accepted
                        </span>
                      )}
                      {request.status === "declined" && (
                        <span className="bg-red-100 text-red-500 text-sm px-3 py-1 rounded-full">
                          Declined
                        </span>
                      )}
                    </td>
                    <td className="text-zinc-600 py-3 text-sm">Request</td>
                    <td className="py-3">
                      {request.status === "pending" && onRSVPStatusChange && (
                        <div className="flex gap-2">
                          <button
                            onClick={() =>
                              onRSVPStatusChange(
                                request._id,
                                "accept",
                                request.attendeeId._id
                              )
                            }
                            className="bg-green-500 text-white text-sm px-4 py-1.5 rounded-xl"
                          >
                            Accept
                          </button>
                          <button
                            onClick={() =>
                              onRSVPStatusChange(
                                request._id,
                                "deny",
                                request.attendeeId._id
                              )
                            }
                            className="bg-red-500 text-white text-sm px-4 py-1.5 rounded-xl"
                          >
                            Decline
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="text-center py-4 text-zinc-500 italic"
                  >
                    &lt;You have not received any requests&gt;
                  </td>
                </tr>
              )}
            </tbody>
          ) : (
            <tbody>
              {invitations.length > 0 ? (
                invitations.map((invitation) => (
                  <tr
                    key={invitation.receiverId._id}
                    className="border-b border-zinc-300"
                  >
                    <td className="text-black font-bold py-3 text-sm">
                      {invitation.receiverId.username}
                    </td>
                    <td className="text-zinc-600 py-3 text-sm">
                      {invitation.receiverId.email}
                    </td>
                    <td className="py-3">
                      {invitation.rsvpStatus === "pending" && (
                        <span className="bg-orange-100 text-amber-500 text-sm px-3 py-1 rounded-full">
                          Pending
                        </span>
                      )}
                      {invitation.rsvpStatus === "accepted" && (
                        <span className="bg-green-100 text-green-500 text-sm px-3 py-1 rounded-full">
                          Accepted
                        </span>
                      )}
                      {invitation.rsvpStatus === "declined" && (
                        <span className="bg-red-100 text-red-500 text-sm px-3 py-1 rounded-full">
                          Declined
                        </span>
                      )}
                    </td>
                    <td className="py-3">
                      {invitation.rsvpStatus === "pending" && (
                        <button
                          onClick={() =>
                            handleSendReminder(
                              invitation.receiverId._id,
                              invitation.receiverId.username,
                              invitation.event._id, // You may need to pass this in props
                              invitation.event.title // You may need to pass this in props
                            )
                          }
                          className="bg-white border border-cyan-500 text-cyan-500 text-sm px-4 py-1.5 rounded-xl"
                        >
                          Send Reminder
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="text-center py-4 text-zinc-500 italic"
                  >
                    &lt;You have not sent any invitations&gt;
                  </td>
                </tr>
              )}
            </tbody>
          )}
        </table>
      </div>
    </div>
  );
};

export default AttendeeTable;
