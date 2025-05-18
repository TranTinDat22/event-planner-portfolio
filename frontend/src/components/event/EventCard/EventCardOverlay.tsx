interface EventCardOverlayProps {
    isOrganizer: boolean;
    isPublic: boolean;
    isAttendee: boolean | undefined;
    handleInviteUsers: (e: React.MouseEvent) => void;
    handleRequestToJoin: (e: React.MouseEvent) => void;
    handleViewEventDetails: () => void;
}

const EventCardOverlay: React.FC<EventCardOverlayProps> = ({
    isOrganizer,
    isPublic,
    isAttendee,
    handleInviteUsers,
    handleRequestToJoin,
    handleViewEventDetails,
}) => {
    return (
        /* Hover Overlay with Buttons */
        <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto flex flex-col justify-end items-center gap-2 transition-opacity duration-300 z-10">
            {isOrganizer && (
                <button
                    onClick={handleInviteUsers}
                    className="w-24 h-6 lg:w-60 lg:h-7 px-2.5 py-1 bg-cyan-500 rounded-[10px]  leading-tight "
                >
                    <div className="flex flex-row justify-center items-center lg:px-2.5  lg:gap-2">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="#FFFFFF"
                            className=" hidden lg:block lg:size-6"
                        >
                            <path d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z" />
                            <path d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z" />
                        </svg>

                        <span className="text-white text-xs lg:text-base font-sans">
                            Invite User
                        </span>
                    </div>
                </button>
            )}
            {/* Request to Join Event button */}
            {!isOrganizer && isPublic && !isAttendee && (
                <button
                    onClick={handleRequestToJoin}
                    className="w-24 h-6 lg:w-60 lg:h-7 px-2.5 py-1 bg-cyan-500 rounded-[10px]  leading-tight "
                >
                    <div className="flex flex-row justify-center items-center lg:px-2.5  lg:gap-2">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="#FFFFFF"
                            className="hidden lg:block lg:size-6"
                        >
                            <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
                        </svg>

                        <span className="text-white text-[0.6rem] lg:text-base font-sans">
                            Request to Join
                        </span>
                    </div>
                </button>
            )}
            <button
                onClick={(e) => {
                    e.stopPropagation();
                    handleViewEventDetails();
                }}
                className="w-24 h-6 lg:w-60 lg:h-7 px-2.5 py-1 bg-white rounded-[10px] text-neutral-950 text-xs lg:text-base font-sans leading-tight mb-2"
            >
                View Details
            </button>
        </div>
    );
};

export default EventCardOverlay;
