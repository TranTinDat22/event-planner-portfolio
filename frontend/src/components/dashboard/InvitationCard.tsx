import React, { useEffect, useState } from "react";
import InvitationModal from "@/components/invitation/invitationDetailModal";
import { userApi, invitationsApi } from "@/constants/api";
import { useAppSelector } from "@/hooks/useAuth";
import { User } from "@/types/userTypes";

type Invitation = {
    _id: string;
    title: string;
    description: string;
    senderId: string;
    event: {
        _id: string;
        title: string;
        date: string;
        type: string;
        imageUrl: string;
    } | null; // <- mark event as possibly null
    receiverId: string;
    rsvpStatus: string;
};

type Props = {
    invitationId: string;
    onRSVPStatusChange?: (
        invitationId: string,
        decision: "accept" | "deny",
        userId: string
    ) => void;
};

const InvitationCard: React.FC<Props> = ({
    invitationId,
    onRSVPStatusChange,
}) => {
    const [invitation, setInvitation] = useState<Invitation | null>(null);
    const [sender, setSender] = useState<User | null>(null);

    const { user } = useAppSelector((state) => state.auth);
    const [error, setError] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Fetch invitation
    useEffect(() => {
        const fetchInvitation = async () => {
            try {
                const res = await invitationsApi.get(`/${invitationId}`);
                console.log("Fetched invitation:", res.data);
                setInvitation(res.data);
            } catch (err) {
                console.error("Failed to fetch invitation:", err);
                setError("Failed to load invitation");
            }
        };

        fetchInvitation();
    }, [invitationId]);

    useEffect(() => {
        console.log("Attempting to fetch sender. Invitation:", invitation);

        const fetchSender = async () => {
            if (!invitation?.senderId) {
                console.warn("No senderId found!");
                return;
            }

            try {
                const res = await userApi.get(`/id/${invitation.senderId}`);
                console.log("Fetched sender:", res.data);
                setSender(res.data);
            } catch (err) {
                console.error("Error fetching sender:", err);
            }
        };

        fetchSender();
    }, [invitation?.senderId]);

    const viewDetail = () => setIsModalOpen(true);

    if (error) return <div>{error}</div>;
    if (!invitation) return <div>Loading invitation...</div>;

    const isSender = invitation.senderId === user?._id;
    const isPublic = invitation.event?.type === "Public";

    return (
        <div className="w-48 h-40 lg:w-96 lg:h-80 relative shadow-md rounded-lg overflow-hidden bg-cyan-500/50">
            {/* Background Overlay */}
            <div className="mt-2 lg:mt-5 inset-0 p-2 lg:p-6 flex flex-col justify-between rounded-lg z-0" />

            {/* Top Row: Date and Tag */}
            <div className="absolute top-2 left-2 lg:top-4 lg:left-4 text-white text-[10px] lg:text-sm z-10 flex items-center gap-1 lg:gap-2 lg:p-2 p-0.75 rounded-full outline-1 outline-white">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="#FFFFFF"
                    className="w-4 h-4 lg:size-5"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                    />
                </svg>
                <span>
                    {invitation.event?.date &&
                        new Date(invitation.event.date).toLocaleDateString()}
                </span>
            </div>

            <div
                className={`absolute top-2 right-2 lg:top-4 lg:right-4 text-white text-[10px] lg:text-sm px-2 py-0.5 lg:px-3 lg:py-1 rounded z-10 ${
                    isPublic ? "bg-green-500" : "bg-red-500"
                }`}
            >
                {isPublic ? "Public" : "Private"}
            </div>

            {/* Center Content */}
            <div className="absolute inset-0 z-10 px-2 py-3 lg:p-6 flex flex-col justify-center items-center text-white gap-1 lg:gap-3">
                <div className="flex flex-col items-start w-full space-y-1 lg:space-y-3">
                    <h2 className="text-xs lg:text-xl font-bold truncate w-full lg:whitespace-normal ">
                        {invitation.title}
                    </h2>
                    <div className="flex items-center mt-1 lg:mt-2">
                        {/* {invitation.senderId && (
              <img
                src={`http://localhost:4000/api/users/${invitation.senderId}/avatar`}
                loading="lazy"
                alt="Sender"
                className={` ${sender?.avatar && 'w-5 h-5 lg:w-9 lg:h-9 outline-1 outline-white rounded-full object-cover'}`}
              />
            )} */}
                        <span className="text-xs lg:text-lg truncate">
                            {sender?.name ?? invitation.senderId} (Sender)
                        </span>
                    </div>
                </div>
                <div className="border-t border-cyan-200 w-full mt-2 lg:mt-5" />
            </div>

            {/* Bottom Row: RSVP + View Details */}

            <div className="absolute bottom-3 left-2 right-2 lg:bottom-5 lg:left-6 lg:right-6 z-10 flex justify-between items-center">
                {!isSender &&
                invitation.rsvpStatus === "pending" &&
                onRSVPStatusChange &&
                user ? (
                    <div className="flex items-center gap-2 lg:gap-3">
                        <button
                            onClick={() =>
                                onRSVPStatusChange(
                                    invitation._id,
                                    "accept",
                                    user._id
                                )
                            }
                            title="Accept"
                            className="w-5 h-5 lg:w-10 lg:h-10 bg-white rounded-full flex items-center justify-center"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="#00B4D8"
                                className="size-4 lg:size-6"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="m4.5 12.75 6 6 9-13.5"
                                />
                            </svg>
                        </button>
                        <button
                            onClick={() =>
                                onRSVPStatusChange(
                                    invitation._id,
                                    "deny",
                                    user._id
                                )
                            }
                            title="Deny"
                            className="w-5 h-5 lg:w-10 lg:h-10 bg-white rounded-full flex items-center justify-center"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="#00B4D8"
                                className="size-4 lg:size-6"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M6 18 18 6M6 6l12 12"
                                />
                            </svg>
                        </button>
                    </div>
                ) : (
                    invitation.rsvpStatus !== "pending" && (
                        <div className="h-6 lg:h-10 bg-white rounded-full px-1 lg:px-4 flex items-center gap-0.25 lg:gap-2">
                            <div className="w-4 h-4 lg:w-6 lg:h-6 relative">
                                {invitation.rsvpStatus === "accepted" ? (
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth={1.5}
                                        stroke="#00B4D8"
                                        className="w-4 h-4 lg:size-6"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="m4.5 12.75 6 6 9-13.5"
                                        />
                                    </svg>
                                ) : (
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth={1.5}
                                        stroke="#00B4D8"
                                        className="w-4 h-4 lg:size-6"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M6 18 18 6M6 6l12 12"
                                        />
                                    </svg>
                                )}
                            </div>
                            <div className="text-cyan-500 text-xs lg:text-sm font-bold">
                                {invitation.rsvpStatus === "accepted"
                                    ? "Accepted"
                                    : "Declined"}
                            </div>
                        </div>
                    )
                )}

                <button
                    onClick={viewDetail}
                    className="bg-cyan-500 text-white text-xs lg:text-base px-2 py-1 lg:px-4 lg:py-2 rounded-lg font-bold"
                >
                    View Details
                </button>
            </div>

            {/* Modal */}
            {invitation && (
                <InvitationModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    invitation={{ ...invitation, sender }}
                />
            )}
        </div>
    );
};

export default InvitationCard;
