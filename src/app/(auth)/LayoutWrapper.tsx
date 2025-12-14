// "use client";

// import { useState } from "react";
// import Navbar from "../components/Navbar";
// import Sidebar from "../components/Sidebar";

// export default function AuthLayout({
//     children,
// }: {
//     children: React.ReactNode;
// }) {
//     const [isSidebarOpen, setIsSidebarOpen] = useState(true);

//     const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

//     return (
//         <div className="flex h-screen overflow-hidden">
//             {/* Sidebar */}
//             <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

//             {/* Main Content Area */}
//             <div
//                 className={`flex flex-col flex-1 transition-all duration-300  ${isSidebarOpen ? "ml-64" : "ml-16"
//                     }`}
//             >
//                 <Navbar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
//                 <main className="flex-1 overflow-y-auto p-6 bg-white">{children}</main>

//                 <footer className="bg-gray-800 text-white w-full flex items-center justify-center py-3 mt-auto">
//                     <p>&copy; {new Date().getFullYear()} My Website</p>
//                 </footer>

//             </div>
//         </div>
//     );
// }
