import React, { useState } from 'react';
import {Menu,X} from 'lucide-react'


const Sidebar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const mockMenuItems = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Manage Users", href: "/admin/users" },
    { label: "Invitations", href: "/admin/invitations" },
    { label: "Events", href: "/admin/events" },
    { label: "Notifications", href: "/admin/notifications" },
  ];

  return (
    <div>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 m-2 rounded bg-gray-100 hover:bg-gray-200"
      >
        <Menu/>
      </button>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Close Button */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-bold">Menu</h2>
          <button onClick={() => setIsOpen(false)} className="text-gray-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Menu Items */}
        <nav className="p-4 space-y-2">
          {mockMenuItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="block px-4 py-2 rounded hover:bg-gray-100 text-gray-800"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;
