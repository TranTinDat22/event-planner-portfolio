import React from "react";

const UserMenu: React.FC = () => {
  return (
    <a href="/account">
      <img
        src="/avt-draft.png"
        alt="User Avatar"
        className="w-10 h-10 rounded-full object-cover border-2 border-blue-500"
      />
    </a>
  );
};

export default UserMenu;
