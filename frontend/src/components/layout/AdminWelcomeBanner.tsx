import React from "react";
import { useAppSelector } from "@/hooks/useAuth";
import fullBlueLine from "@/assets/Full_blueLine.png";
import fullRibbon from "@/assets/Full_ribbon.png";
import defaultAvatar from "@/assets/default-avatar.jpg";
import { navigate } from "@/helpers/navigate";
import { RoutePath } from "@/constants/route.constants";

const WelcomeBanner: React.FC = () => {
    const { user } = useAppSelector((state) => state.auth);
    const displayName = user?.name || user?.username || "User Name";

    const avatarFilename = user?.avatar;
    const avatarURL = avatarFilename
        ? `http://localhost:4000/uploads/avatars/${avatarFilename}`
        : defaultAvatar;

    const handleCreateNewEvent = () => {
        navigate(RoutePath.EVENT_FORM);
    };
    return (
        <div className="relative bg-[#E5F6FB] rounded-md p-6 sm:p-10">
            {/* Ribbon - appears on top, spills below the banner */}
            <img
                src={fullRibbon}
                alt="Decorative ribbon"
                className="absolute z-30 -bottom-10 -left-12 h-30 lg:-bottom-20 lg:-left-20 lg:h-65 lg:rotate-10 pointer-events-none select-none"
            />

            {/* Blue line - top-right, mirrored horizontally */}
            <img
                src={fullBlueLine}
                alt="Decorative blue line"
                className="absolute z-20 -top-5 -right-5 w-30 lg:w-60 lg:-top-10 -rotate-5 transform -scale-x-100 pointer-events-none select-none"
            />

            {/* Content */}
            <div className="relative z-40 flex flex-col items-center space-y-5">
                {/* Avatar */}
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-sky-600 shadow-md">
                    <img
                        src={avatarURL}
                        alt="User Avatar"
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Text */}
                <div className="text-center space-y-3">
                    <div className="text-xl lg:text-4xl font-bold text-black">
                        Welcome back,{" "}
                        <span className="text-sky-600">{displayName}!</span>
                    </div>
                    <p className="text-sm lg:text-3xl font-semibold text-black">
                        Let’s take a look at what’s happening today?
                    </p>
                </div>

                {/* Button Create New Event */}
                <button
                    onClick={handleCreateNewEvent}
                    className="cursor-pointer lg:h-14 bg-cyan-500 rounded-xl active:bg-cyan-600 active:scale-95 transition-all duration-10"
                >
                    <div className="flex flex-row justify-center items-center px-4 py-2 lg:py-3 gap-1">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="#FFFFFF"
                            className="size-6"
                        >
                            <path
                                fill-rule="evenodd"
                                d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z"
                                clip-rule="evenodd"
                            />
                        </svg>

                        <span className="text-white text-lg lg:text-2xl">
                            Create New Event
                        </span>
                    </div>
                </button>
            </div>
        </div>
    );
};

export default WelcomeBanner;
