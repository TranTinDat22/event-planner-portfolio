import React from 'react';
import { navigate } from '@/helpers/navigate';
import { RoutePath } from '@/constants/route.constants';

type Props = {
  src: string;    // URL of the user's avatar image
  userId: string; // Unique identifier for the user
};

// UserSection component displays the user's avatar and navigates to their profile on click
const UserSection: React.FC<Props> = ({ src, userId }) => {
  // Handles click event to navigate to the user's profile page
  const handleClick = (userId: string) => {
    navigate(RoutePath.PROFILE); // Navigate to the user's personal UserDetail page
  };

  return (
    <div
      className="flex justify-start items-center cursor-pointer"
      onClick={() => handleClick(userId)}
    >
      {/* Avatar container with responsive sizing and rounded appearance */}
      <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 inline-flex flex-col justify-center items-center overflow-hidden rounded-full">
        {/* User avatar image */}
        <img
          src={src}
          alt="User Avatar"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default UserSection;
