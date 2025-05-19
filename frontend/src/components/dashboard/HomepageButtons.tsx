import React from "react";
import { navigate } from "@/helpers/navigate";
import { RoutePath } from "@/constants/route.constants";
import { generatePath } from "react-router-dom";

type HomepageButtonsProps = {
    label: string;
};

const HomepageButtons: React.FC<HomepageButtonsProps> = ({ label }) => {
    const handleClick = () => {
        if (label === "Create New Event") {
            navigate(RoutePath.EVENT_FORM);
        } else if (label === "View All Events") {
            navigate(RoutePath.EVENTS);
        } else if (label === "View All Invitations") {
            navigate(RoutePath.INVITATIONS);
        } else if (label === "View Details") {
            navigate(generatePath(RoutePath.EVENT_VIEW, { id: "eventId" })); // Replace 'eventId' with actual event ID
        } else {
            console.warn("Unknown action for label:", label);
        }
    };

    return (
        <>
            {/* Button Create New Event */}
            <button
                onClick={handleClick}
                className="cursor-pointer lg:h-14 bg-cyan-500 rounded-xl active:bg-cyan-600 active:scale-95 transition-all duration-10 px-4 py-2 lg:py-3 text-white text-lg lg:text-2xl"
            >
                {label}
            </button>
        </>
    );
};

export default HomepageButtons;