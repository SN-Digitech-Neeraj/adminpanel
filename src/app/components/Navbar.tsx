"use client";

import { Bell, MessageCircleHeart, User } from "lucide-react";
import React from "react";

interface NavbarProps {
    isSidebarOpen: boolean;
    toggleSidebar: () => void;
}

export default function Navbar({ isSidebarOpen, toggleSidebar }: NavbarProps) {
    return (
        <header
            className={`fixed top-0 right-0 z-50 bg-transparent text-black opacity-80 flex items-center justify-between px-4 h-14  transition-all duration-300`}
            style={{
                left: isSidebarOpen ? "16rem" : "4rem", // same as sidebar width
                width: isSidebarOpen ? "calc(100% - 16rem)" : "calc(100% - 4rem)",
            }}
        >
            {/* <button
                onClick={toggleSidebar}
                className="md:hidden p-4 focus:outline-none hover:bg-blue-700 rounded"
            >
                ☰
            </button> */}

            <h1 className="font-bold text-lg">Neeraj, Admin Panel</h1>
            <div className="flex gap-4 justify-center items-center text-sm opacity-90">

                <button className="flex justify-center items-center" title="Notification">
                    <Bell size={22} />
                </button>

                <button className="flex justify-center items-center" title="Profile">
                    <User size={22} />
                </button>

            </div>
        </header>
    );
}
