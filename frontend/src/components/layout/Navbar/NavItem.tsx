import React from "react";

interface NavItemProps {
  label: string;
  href: string;
}

const NavItem = ({ label, href }: NavItemProps) => {
  return (
    <a
      href={href}
      className="text-gray-700 hover:text-blue-600 transition-colors"
    >
      {label}
    </a>
  );
};

export default NavItem;