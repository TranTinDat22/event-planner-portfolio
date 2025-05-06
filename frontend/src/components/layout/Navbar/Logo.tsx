import React from "react";
import { useNavigate } from "react-router-dom";
import LogoRounded from "../../../assets/logo/Logo_PB_RoundEdges.png";

const Logo: React.FC = () => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate("/dashboard");
    };

    return (
        <div
            className="flex items-center gap-2 sm:gap-4 md:gap-6 cursor-pointer"
            onClick={handleClick}
        >
            <img
                className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-[20px]"
                src={LogoRounded}
                alt="Logo"
            />
            <div className="text-base sm:text-xl md:text-2xl lg:text-3xl text-cyan-500 font-medium font-['SF_Pro']">
                PlanBro?
            </div>
        </div>
    );
};

export default Logo;
