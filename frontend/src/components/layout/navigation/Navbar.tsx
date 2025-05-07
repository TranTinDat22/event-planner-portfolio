import React from "react";
import Logo from "@/components/layout/navigation/Logo";
import Us from "@/components/layout/navigation/UserSection";
import { useUserContext } from "../../../contexts/UserContext.tsx";

const Navbar: React.FC = () => {
    const { user, isLoggedIn, logout } = useUserContext();

    if (!isLoggedIn || !user) {
        return (
            <nav className="w-full h-[70px] sm:h-[80px] md:h-[100px] flex justify-between items-center bg-[#F4F4F4] px-4 md:px-20">
                <Logo />
                <div className="flex items-center gap-4 text-gray-500 text-sm">
                    Loading...
                </div>
            </nav>
        );
    }

    return (
        <nav className="w-full h-[70px] sm:h-[80px] md:h-[100px] flex justify-between items-center bg-[#F4F4F4] px-4 md:px-20">
            <Logo />
            <div className="flex items-center">
                <UserSection src={user.avatar} userId={user.id} />
                <span className="text-3xl cursor-pointer ml-4" onClick={logout}>
                    <i className="ri-logout-circle-r-line"></i>
                </span>
            </div>
        </nav>
    );
};

export default Navbar;
