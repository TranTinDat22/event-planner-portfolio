import React from "react";
import NavItem from "./NavItem";
import UserMenu from "./UserMenu";

const NavBar: React.FC = () => {
  return (
    <nav className="bg-white p-4">
      <ul className="flex list-none gap-6">
        {[
          "Home",
          "Manage Event",
          "Invitation",
          "Discussion Board",
          "Notifications",
        ].map((item) => (
          <li key={item} className="relative group cursor-pointer">
            <a
              href={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-[18px] text-[#333] no-underline py-1 inline-block"
            >
              {item}
            </a>
            {/* underline effect */}
            <span className="absolute left-0 bottom-0 w-0 h-1 bg-blue-500 transition-all duration-300 ease-in-out group-hover:w-full"></span>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default NavBar;
