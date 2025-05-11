import React, { useState, useEffect } from "react";
import axios from "axios";
import { FiMenu, FiX } from "react-icons/fi";
import Logo from "@/components/layout/Navbar/Logo";
import PageNavigation from "@/components/layout/Navbar/PageNavigation";
import UserSection from "@/components/layout/Navbar/UserSection";
import LogoutButton from "@/components/layout/Navbar/LogoutButton";
import Sidebar from "@/components/common/Sidebar";

const Navbar = () => {
    const [user, setUser] = useState<{
        id: string;
        role: string;
        avatar: string;
    } | null>(null);

    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                // DEBUG: fake user nếu không có API thật
                const fakeUser = {
                    id: "1",
                    role: "admin",
                    avatar: "https://i.pravatar.cc/150?img=3", // ảnh avatar giả
                };
                setUser(fakeUser);

                // Nếu có API thật thì uncomment dòng này
                // const response = await axios.get("/api/users/me");
                // setUser(response.data);
            } catch (error) {
                console.error("Failed to fetch user:", error);
            }
        };

        fetchUser();
    }, []);

    return (
        <nav className="relative bg-[#F4F4F4] px-3 md:px-10">
            <div className="h-[70px] sm:h-[80px] md:h-[100px] flex items-center justify-between gap-4">
                {/* Logo (left) */}
                <div className="flex items-center gap-2 ml-[-55px] md:ml-[-16px]">
                    <Sidebar />
                    <Logo />
                </div>


                {/* Page navigation (center, grows to take space) */}
                <div className="hidden md:flex flex-grow justify-center overflow-x-auto">
                    <PageNavigation role={user?.role ?? null} />
                </div>

                {/* Avatar + Logout (right) */}
                <div className="hidden md:flex items-center gap-3 flex-shrink-0">
                    {user && <UserSection src={user.avatar} userId={user.id} />}
                    <LogoutButton />
                </div>

                {/* Mobile menu toggle button */}
                <button
                    className="md:hidden text-3xl ml-2"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <Sidebar /> : <FiMenu />}
                </button>
            </div>

            {/* Mobile navigation */}
            {isOpen && (
                <div className="absolute z-20 top-[70px] left-0 w-full bg-[#F4F4F4] py-4 px-4 flex flex-col gap-4 md:hidden shadow-md mb-10">
                    <PageNavigation role={user?.role ?? null} />
                    {user && (
                        <UserSection src={user.avatar} userId={user.id} />
                    )}{" "}
                    <span className="cursor-pointer ml-5">
                        <LogoutButton />{" "}
                    </span>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
