
import React from "react";
import fullBlueLine from "../../assets/Full_blueLine.png";
import fullRibbon from "../../assets/Full_ribbon.png";
import Sidebar from "../common/Sidebar";

type BannerProps = {
  title: string;
};

const Banner: React.FC<BannerProps> = ({ title }) => {
  return (
    <div className="relative">
    {/* Sidebar always on top */}
    <div className="z-50 fixed top-4 left-4">
      <Sidebar />
    </div>
    
    <div className="relative bg-[#E5F6FB] w-full rounded-md p-6 sm:p-10">
      {/* Ribbon - appears on top, spills below the banner */}
      <img
        src={fullRibbon}
        alt="Decorative ribbon"
        className="absolute z-30 -bottom-8 -left-5 h-25 rotate-10 lg:-bottom-15 lg:-left-10 lg:h-40 lg:rotate-10 pointer-events-none select-none"
      />

      {/* Blue line - top-right, mirrored horizontally */}
      <img
        src={fullBlueLine}
        alt="Decorative blue line"
        className="absolute z-20 -top-10 -right-5 w-30 lg:w-40 lg:-top-10 lg:right-5 -rotate-10 transform -scale-x-100 pointer-events-none select-none"
      />

      {/* Content */}
      <div className="relative z-40 flex flex-col items-center space-y-5">
        {/* Text */}
        <div className="text-center space-y-3">
          <div className="text-xl lg:text-4xl font-bold text-black">
            {title}
          </div>
        </div>
      </div>
    </div>
  </div>
  );
};

export default Banner;
