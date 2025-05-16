import React, { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import Logo from "@/components/layout/Navbar/Logo";
import PageNavigation from "@/components/layout/Navbar/PageNavigation";
import UserSection from "@/components/layout/Navbar/UserSection";
import LogoutButton from "@/components/layout/Navbar/LogoutButton";
import { useAppSelector } from "@/hooks/useAuth";
import { UserRole } from "@/enums/user.enums";
import defaultAvatar from "@/assets/default-avatar.jpg";

const Navbar = () => {
    const { user } = useAppSelector((state) => state.auth);

    const userId = user?._id || "";
    const [isOpen, setIsOpen] = useState(false);

    const avatarURL = user?.avatar
        ? `http://localhost:4000/uploads/avatars/${user?.avatar}`
        : defaultAvatar;

    return (
        <nav className="relative bg-[#F4F4F4] px-3 md:px-20">
            <div className="h-[70px] sm:h-[80px] md:h-[100px] flex items-center justify-between gap-4">
                {/* Logo (left) */}
                <div className="flex-shrink-0">
                    <Logo />
                </div>

                {/* Page navigation (center, grows to take space) */}
                <div className="hidden md:flex flex-grow justify-center overflow-x-auto">
                    <PageNavigation role={user?.role ?? UserRole.USER} />
                </div>

                {/* Avatar + Logout (right) */}
                <div className="hidden md:flex items-center gap-3 flex-shrink-0">
                    {user && <UserSection src={avatarURL} userId={userId} />}
                    <LogoutButton />
                </div>

                {/* Mobile menu toggle button */}
                <button
                    className="md:hidden text-3xl ml-2"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <FiX /> : <FiMenu />}
                </button>
            </div>

            {/* Mobile navigation */}
            {isOpen && (
                <div className="absolute z-20 top-[70px] left-0 w-full bg-[#F4F4F4] py-4 px-4 flex flex-col gap-4 md:hidden shadow-md mb-10">
                    <PageNavigation role={user?.role ?? UserRole.USER} />
                    {user && <UserSection src={avatarURL} userId={userId} />}
                    <span className="cursor-pointer ml-5">
                        <LogoutButton />{" "}
                    </span>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
