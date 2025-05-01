import { NavLink } from "react-router-dom";

type NavBarProps = {
    children?: React.ReactNode;
    // you can also add other props here, like title, links, etc.
  };

const NavBar: React.FC<NavBarProps> =  ({children}) => {
  const baseLinkStyle = "text-sm px-3 py-2";
  const activeStyle = "text-sky-600 font-bold border-b-2 border-sky-600";

  return (
    <header className="bg-white shadow-md py-4 px-6 flex justify-between items-center">
      <h1 className="text-xl font-bold text-sky-600">PlanBro?</h1>
      <nav className="flex space-x-4">
        <NavLink
          to="/Home"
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
        {/* Add more NavLinks here as needed */} 
        <div>
            {children}
        </div>
      </nav>
    </header>
  );
};

export default NavBar;
