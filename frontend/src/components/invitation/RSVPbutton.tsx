// components/invitation/RSVPButtons.tsx
import React, { useState } from "react";
import { invitationsApi, groupApi } from "@/constants/api";
import handleAxiosError from "@/errors/axiosErrors";

const RSVPButtons = ({ invitation, setInvitation, currentUser }: any) => {
    const [message, setMessage] = useState("");

    const handleRSVP = async (decision: "accept" | "deny") => {
        try {
            await invitationsApi.patch(
                `/${invitation._id}/${decision}`,
                {},
                { withCredentials: true }
            );

            setInvitation({
                ...invitation,
                rsvpStatus: decision === "accept" ? "accepted" : "declined",
            });

            alert(
                `You have ${
                    decision === "accept" ? "accepted" : "declined"
                } the invitation.`
            );

            if (decision === "accept") {
                try {
                    const response = await groupApi.post(
                        "/add-user",
                        {
                            eventId: invitation.event?._id,
                            userId: currentUser?._id,
                        },
                        { withCredentials: true }
                    );
                    setMessage("User successfully added to the event.");
                    console.log("Updated Group:", response.data);
                } catch (err: any) {
                    setMessage(
                        "Failed to add user: " +
                            (err.response?.data?.error || "Unknown error")
                    );
                }
            }
        } catch (error) {
            const { message } = handleAxiosError(error);
            alert(message);
        }
    };

    if (invitation.rsvpStatus !== "pending") {
        return <span className="text-green-600 font-medium">Responsed</span>;
    }

    return (
        <div className="flex gap-1.5">
            <button
                onClick={() => handleRSVP("accept")}
                className="w-8 h-8 flex items-center justify-center bg-green-100 text-green-600 rounded-full hover:bg-green-200"
                title="Accept"
            >
                ✓
            </button>
            <button
                onClick={() => handleRSVP("deny")}
                className="w-8 h-8 flex items-center justify-center bg-red-100 text-red-600 rounded-full hover:bg-red-200"
                title="Deny"
            >
                ✕
            </button>
        </div>
    );
};

export default RSVPButtons;
