import React from "react";
import { useNavigate } from "react-router-dom";

const Logo: React.FC = () => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate("/dashboard");
    };

    return (
        <div className="text-center justify-start text-cyan-500 text-5xl font-normal font-['Itim']">
            PlanBro?
        </div>
    );
};

export default Logo;
