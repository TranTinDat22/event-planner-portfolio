import { NavLink } from "react-router-dom";
import Sidebar from "@/components/common/Sidebar";

type NavBarProps = {
  children?: React.ReactNode;
  // You can also add other props here, like title, links, etc.
};

const NavBar: React.FC<NavBarProps> = ({ children }) => {
  const baseLinkStyle = "text-base px-4 py-3"; // Increased text and padding
  const activeStyle = "text-sky-600 font-bold border-b-2 border-sky-600";

  return (
    <header className="bg-white border-b border-gray-200 py-5 px-8 flex justify-between items-center">
      {/* Sidebar always on top */}
    <div className="z-50 fixed top-4 left-4">
      <Sidebar />
    </div>
      <h1 className="text-2xl font-bold text-sky-600 pl-25">PlanBro?</h1>
      <nav className="flex space-x-6">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `${baseLinkStyle} ${isActive ? activeStyle : "text-gray-600"}`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/Profile"
          className={({ isActive }) =>
            `${baseLinkStyle} ${isActive ? activeStyle : "text-gray-600"}`
          }
        >
          Profile
        </NavLink>
        <NavLink
          to="/EventForm"
          className={({ isActive }) =>
            `${baseLinkStyle} ${isActive ? activeStyle : "text-gray-600"}`
          }
        >
          Create Event
        </NavLink>
        <NavLink
          to="/MyEvent"
          className={({ isActive }) =>
            `${baseLinkStyle} ${isActive ? activeStyle : "text-gray-600"}`
          }
        >
          My Events
        </NavLink>
        <NavLink
          to="/discussions"
          className={({ isActive }) =>
            `${baseLinkStyle} ${isActive ? activeStyle : "text-gray-600"}`
          }
        >
          Discussions
        </NavLink>
        <div>
          {children}
        </div>
      </nav>
    </header>
  );
};

export default NavBar;
