// src/components/common/WelcomeBanner.tsx
import React from 'react';
import { useAppSelector } from '../../hooks/useAuth';
import fullBlueLine from '../../assets/Full_blueLine.png';
import fullRibbon from '../../assets/Full_ribbon.png';
import SideBar from '../../components/dashboard/Sidebar';
import defaultAvatar from "../../assets/default-avatar.jpg";


const WelcomeBanner: React.FC = () => {
  const { user } = useAppSelector((state) => state.auth);
  const displayName = user?.name || user?.username || "User Name";

  const avatarFilename = user?.avatar; // e.g., "yy898357-avatar.jpg"
  console.log(avatarFilename);
  const avatarURL = avatarFilename
    ? `http://localhost:5000/uploads/avatars/${avatarFilename}`
    : defaultAvatar; // fallback image

  return (
    <div className="relative">
    {/* Sidebar always on top */}
    <div className="z-50 fixed top-4 left-4">
      <SideBar />
    </div>
    
    <div className="relative bg-[#E5F6FB] rounded-md p-6 sm:p-10 overflow-hidden">
      {/* Decorative backgrounds */}
      <img
        src={fullRibbon}
        alt="Decorative blue line"
        className="absolute top-20 left-5 -translate-x-1/2 -translate-y-1/2 w-56 pointer-events-none select-none"
      />
      <img
        src={fullBlueLine}
        alt="Decorative ribbon"
        className="absolute top--15 right-5 translate-x-1/2 -translate-y-1/2 w-56 pointer-events-none select-none"
      />

      <div className="relative z-10 flex flex-col items-center space-y-4">
        {/* Avatar Container */}
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-sky-600 shadow-md">
          <img
            src={avatarURL}
            alt="User Avatar"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Text content */}
        <div className="relative z-10 flex flex-col space-y-2 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-black">
            Welcome back, <span className="text-sky-600">{displayName}!</span>
          </h1>
          <p className="text-xl sm:text-2xl font-semibold text-black">
            Let’s take a look at what’s happening today?
          </p>
        </div>
      </div>
    </div>
  </div>
  );
};

//image && src =="/upload/yy898357-avatar.jpg"

export default WelcomeBanner;
