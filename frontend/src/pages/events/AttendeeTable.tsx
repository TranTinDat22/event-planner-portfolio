import React from "react";
import { Invitation } from "@/types/invitationTypes";

interface AttendeeProps {
  invitations: Invitation[];
}

const AttendeeTable: React.FC<AttendeeProps> = ({ invitations }) => {
  return (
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
                    {invitation.receiverId.name}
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
                    {invitation.rsvpStatus === "accepted" && (
                      <button
                        onClick={() => console.log("delete")}
                        className="cursor-pointer bg-rose-50 rounded-xl px-3 sm:px-4 py-1.5 sm:py-2"
                      >
                        <div className="text-red-500 text-sm sm:text-lg font-sans">
                          Delete Attendee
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
  );
};

export default AttendeeTable;
