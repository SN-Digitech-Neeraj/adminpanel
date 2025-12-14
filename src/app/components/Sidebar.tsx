"use client";

import { useState } from "react";
import { LogOut, Menu, Settings, User, X } from "lucide-react";

interface SidebarProps {
    isOpen: boolean;
    toggleSidebar: () => void;
}

export default function Sidebar({ isOpen, toggleSidebar }: SidebarProps) {
    return (
        <>
            {/* Overlay for mobile */}
            <div
                onClick={toggleSidebar}
                className={`fixed inset-0 bg-black/50 z-30 md:hidden transition-opacity duration-300 ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"
                    }`}
            ></div>

            {/* Sidebar */}
            <aside
                className={`fixed md:relative top-0 left-0 h-screen bg-gray-800 text-white flex flex-col transition-all duration-300 z-40 ${isOpen ? "w-64" : "w-16"
                    }`}
            >
                <div className="flex items-center justify-between p-4 border-b border-gray-700">
                    <h2 className={`text-lg font-bold ${!isOpen && "hidden"}`}>
                        Dashboard
                    </h2>
                    <button
                        onClick={toggleSidebar}
                        className="text-gray-300 hover:text-white focus:outline-none"
                    >
                        {isOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>

                {/* Scrollable content */}
                <nav className="flex-1 overflow-y-auto p-2 space-y-2">
                    {[
                        { label: "Home", emoji: "🏠", href: "/" },
                        { label: "Products", emoji: "🛒", href: "/products" },
                        { label: "Orders", emoji: "📦", href: "/orders" },
                        { label: "Revenue", emoji: "👤", href: "/revenue" },
                        { label: "Settings", emoji: "⚙️", href: "/settings" },
                        { label: "Reports", emoji: "📊", href: "/reports" },
                        { label: "Analytics", emoji: "📈", href: "/analytics" },
                        { label: "Support", emoji: "💬", href: "/support" },
                    ].map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className="flex items-center gap-3 p-2 rounded hover:bg-gray-700 transition-colors"
                        >
                            <span>{item.emoji}</span>
                            {isOpen && <span>{item.label}</span>}
                        </a>
                    ))}
                </nav>

                <div className="p-3 border-t border-gray-700 text-sm h-14">
                    {/* Setting, Profile, Logout */}
                    {isOpen ? (
                        <div className="flex items-center gap-10 text-gray-300 justify-center">
                            <button className="flex items-center gap-2 hover:text-white transition">
                                <User size={18} />
                                {/* <span>Profiles</span> */}
                            </button>

                            <button className="flex items-center gap-2 hover:text-white transition">
                                <Settings size={18} />
                            </button>

                            <button className="flex items-center gap-2 hover:text-white transition">
                                <LogOut size={18} />
                            </button>
                        </div>
                    ) : (
                        <LogOut size={18} />
                    )}
                </div>
            </aside>
        </>
    );
}
