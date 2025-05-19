// components/invitation/InvitationCardContent.tsx
import React from "react";
import RSVPButtons from "@/components/invitation/RSVPbutton";

const InvitationCardContent = ({
    invitation,
    sender,
    receiver,
    isSender,
    currentUser,
    setInvitation,
    openModal,
}: any) => {
    const isPublic = invitation.event?.type?.toLowerCase().trim() === "public";

    return (
        <>
            {/* Header */}
            <div className="flex justify-between items-start mb-2">
                <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${
                        isPublic ? "bg-green-500" : "bg-red-500"
                    }`}
                >
                    {isPublic ? "public" : "private"}
                </span>
                <span className="text-gray-400 text-xs">
                    Event time:{" "}
                    {invitation.event?.date
                        ? new Date(invitation.event.date).toLocaleString()
                        : "No date"}
                </span>
            </div>

            {/* Info */}
            <div className="mb-2">
                <p className="text-sm text-gray-600">
                    {isSender ? (
                        <>
                            <span className="font-bold">From:</span> You{" "}
                            <span className="font-bold"> - </span>{" "}
                            {receiver?.name ?? invitation.receiverId}
                        </>
                    ) : (
                        <>
                            <span className="font-bold">From:</span>{" "}
                            {sender?.name ?? invitation.senderId}{" "}
                            <span className="font-bold"> - </span> You
                        </>
                    )}
                </p>
                <p className="text-base font-bold text-gray-900">
                    {invitation.title}
                </p>
                <p className="text-gray-700">{invitation.description}</p>
            </div>

            <hr className="my-2" />

            {/* Footer */}
            <div className="flex items-center justify-between mt-4 w-full">
                <button
                    className="text-blue-500 hover:underline"
                    onClick={openModal}
                >
                    View detail &gt;
                </button>
                {!isSender && (
                    <RSVPButtons
                        invitation={invitation}
                        setInvitation={setInvitation}
                        currentUser={currentUser}
                    />
                )}
            </div>
        </>
    );
};

export default InvitationCardContent;
