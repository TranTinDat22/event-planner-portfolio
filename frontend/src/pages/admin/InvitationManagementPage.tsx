import React, { useEffect, useState } from "react";
import { invitationsApi, userApi } from "@/constants/api";
import { InvitationManagement as Invitation } from "@/types/invitationTypes";
import { ExtendedInvitation } from "@/types/invitationTypes";

/**
 * InvitationListPage component displays a list of all invitations in the admin panel.
 *
 * - Fetches all invitations from the backend API.
 * - For each invitation, retrieves the sender and receiver user names.
 * - Displays the invitations in a table with columns for event title, inviter, invitee, status, and sent date.
 * - Applies row coloring based on the invitation's RSVP status (pending, accepted, declined).
 * - Shows loading and empty states as appropriate.
 *
 * @component
 * @returns {JSX.Element} The rendered invitation management page.
 */
export default function InvitationListPage() {
  const [invitations, setInvitations] = useState<ExtendedInvitation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchInvitations() {
      try {
        const res = await invitationsApi.get("/");
        const rawInvitations: Invitation[] = res.data;

        // Fetch sender and receiver names for each invitation
        const enrichedInvitations: ExtendedInvitation[] = await Promise.all(
          rawInvitations.map(async (inv) => {
            try {
              const [senderRes, receiverRes] = await Promise.all([
                userApi.get(`/id/${inv.senderId}`),
                userApi.get(`/id/${inv.receiverId}`),
              ]);
              return {
                ...inv,
                senderName: senderRes.data.name,
                receiverName: receiverRes.data.name,
              };
      

            } catch (err) {
              console.error("Failed to fetch user info for invitation:", inv._id, err);
              return {
                ...inv,
                senderName: "Unknown",
                receiverName: "Unknown",
              };
            }
          })
        );

        setInvitations(enrichedInvitations);
      } catch (err) {
        console.error("Failed to fetch invitations", err);
      } finally {
        setLoading(false);
      }
    }

    fetchInvitations();
  }, []);

  const getRowColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending":
        return "bg-yellow-50";
      case "accepted":
        return "bg-green-50";
      case "declined":
        return "bg-red-50";
      default:
        return "";
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-semibold mb-6 text-gray-800">All Invitations</h1>

      {loading ? (
        <p className="text-gray-600">Loading invitations...</p>
      ) : invitations.length === 0 ? (
        <p className="text-gray-500">No invitations found.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg shadow-md border border-gray-200">
          <table className="min-w-full bg-white text-sm">
            <thead className="bg-blue-100 text-gray-700 text-left">
              <tr>
                {["Event Title", "Inviter", "Invitee", "Status", "Sent At"].map((header) => (
                  <th key={header} className="p-4 border-b font-semibold">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {invitations.map((inv) => (
                <tr
                  key={inv._id}
                  className={`hover:bg-gray-100 ${getRowColor(inv.rsvpStatus)}`}
                >
                  <td className="p-4 border-b">{inv.title}</td>
                  <td className="p-4 border-b">{inv.senderName}</td>
                  <td className="p-4 border-b">{inv.receiverName}</td>
                  <td className="p-4 border-b">{inv.rsvpStatus}</td>
                  <td className="p-4 border-b">
                    {new Date(inv.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
