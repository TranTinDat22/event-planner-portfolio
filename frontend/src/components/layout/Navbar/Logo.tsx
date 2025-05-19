import React from 'react';
import { navigate } from '@/helpers/navigate';
import LogoRounded from '@/assets/logo/Logo_PB_RoundEdges.png';
import { RoutePath } from '@/constants/route.constants';

// Logo component for the navbar
const Logo: React.FC = () => {

  // Handle logo click: navigate to dashboard
  const handleClick = () => {
    navigate(RoutePath.DASHBOARD);
  };

  return (
    <div
      className="flex items-center gap-2 sm:gap-4 md:gap-6 cursor-pointer"
      onClick={handleClick} // Clickable logo container
    >
      {/* Logo image */}
      <img
        className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-[20px]"
        src={LogoRounded}
        alt="Logo"
      />
      {/* Logo text */}
      <div className="text-base sm:text-xl md:text-2xl lg:text-3xl text-cyan-500 font-medium font-['SF_Pro']">
        PlanBro?
      </div>
    </div>
  );
};

export default Logo;
