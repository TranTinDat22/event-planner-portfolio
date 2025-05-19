import { Link, useLocation } from "react-router-dom";
import { AdminNavigation } from "@/constants/admin.constants";
import { UserNavigation } from "@/constants/user.constants";
import { UserRole } from "@/enums/user.enums";
import { useState } from "react";

type PageNavigationProps = {
    className?: string;
    role: string | null;
};

type NavChild = { label: string; path: string };
type NavItem = { label: string; path: string; children?: NavChild[] };

/**
 * Renders the main page navigation bar with support for user and admin roles.
 * Displays navigation items based on the current user's role and highlights the active route.
 * Supports dropdown submenus for navigation items with children, with mouse hover interactions.
 *
 * @param className - Optional additional CSS classes for the navigation container.
 * @param role - The current user's role, used to determine which navigation items to display.
 *
 * @returns The navigation bar component with role-based navigation and dropdown support.
 *
 * @remarks
 * - Uses `useLocation` from `react-router-dom` to determine the current path for active highlighting.
 * - Dropdown menus are shown on mouse hover and hidden with a short delay to improve UX.
 * - Navigation items and their children are defined by `AdminNavigation` and `UserNavigation` objects.
 */
const PageNavigation: React.FC<PageNavigationProps> = ({
    className = "",
    role,
}) => {
    const location = useLocation();
    const currentPath = location.pathname.endsWith("/")
        ? location.pathname.slice(0, -1)
        : location.pathname;
    const isActive = (path: string) => {
        const normalized = path.endsWith("/") ? path.slice(0, -1) : path;
        return currentPath === normalized;
    };

    const navItems: NavItem[] =
        role === UserRole.ADMIN
            ? Object.values(AdminNavigation)
            : Object.values(UserNavigation);

    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const [timeoutId, setTimeoutId] = useState<NodeJS.Timeout | null>(null);

    const handleMouseEnter = (index: number) => {
        if (timeoutId) clearTimeout(timeoutId);
        setOpenIndex(index);
    };

    const handleMouseLeave = () => {
        const id = setTimeout(() => {
            setOpenIndex(null);
        }, 100); // delay 100ms
        setTimeoutId(id);
    };

    return (
        <div className={`flex gap-2 ${className}`}>
            <ul className="flex flex-wrap flex-col sm:flex-row list-none gap-3 sm:gap-6 md:gap-9">
                {navItems.map((item: NavItem, index: number) => (
                    <li
                        key={index}
                        className="relative cursor-pointer"
                        onMouseEnter={() => handleMouseEnter(index)}
                        onMouseLeave={handleMouseLeave}
                    >
                        <span className="text-black hover:text-[#00B4D8] text-sm sm:text-base md:text-lg lg:text-xl font-medium font-['SF_Pro']">
                            <Link to={item.path || ""}>{item.label}</Link>
                        </span>
                        {item.children && openIndex === index && (
                            <ul className="absolute left-0 top-full bg-white shadow-md mt-1 rounded-lg z-50 transition-all duration-300">
                                {item.children.map(
                                    (child: NavChild, cIndex: number) => (
                                        <li key={cIndex}>
                                            <Link
                                                to={child.path}
                                                className={`block px-4 py-2 whitespace-nowrap text-xs sm:text-sm md:text-base text-gray-800 hover:text-[#00B4D8] ${
                                                    isActive(child.path)
                                                        ? "font-bold"
                                                        : ""
                                                }`}
                                            >
                                                {child.label}
                                            </Link>
                                        </li>
                                    )
                                )}
                            </ul>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default PageNavigation;
