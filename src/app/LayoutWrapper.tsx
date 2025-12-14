"use client";

import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";


export default function MarkettingLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

    return (
        <div className="flex h-screen overflow-hidden">
            {/* Sidebar */}
            <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

            {/* Main Content Area */}
            <div
                className={`flex flex-col flex-1 transition-all duration-300 ${isSidebarOpen ? "md:ml-0" : "md:ml-0"
                    }`}
            >
                <Navbar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
                <main className="flex-1 overflow-y-auto px-4 py-4 mt-14 bg-white">{children}</main>

                <footer className="fixed bottom-0 right-0 z-40 bg-gray-600 text-white flex items-center justify-center px-4 h-14 transition-all duration-300"
                    style={{
                        left: isSidebarOpen ? "16rem" : "4rem", // same as sidebar width
                        width: isSidebarOpen ? "calc(100% - 16rem)" : "calc(100% - 4rem)",
                    }}>
                    <p>&copy; {new Date().getFullYear()} My Website</p>
                </footer>
            </div>
        </div>
    );
}
