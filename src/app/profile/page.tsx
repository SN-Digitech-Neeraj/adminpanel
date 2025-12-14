"use client";

import { useState } from "react";
import { Camera, Mail, Phone, MapPin, User, Briefcase } from "lucide-react";

export default function Profile() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const user = {
        name: "Neeraj Sharma",
        email: "neeraj@example.com",
        phone: "+91 98765 43210",
        role: "Administrator",
        location: "Jhansi, Uttar Pradesh, India",
        joined: "March 2023",
        image:
            "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=400&q=80",
    };

    return (
        <section
            className="transition-all duration-300 min-h-screen bg-gray-50 p-4 overflow-y-auto"
            style={{
                marginLeft: isSidebarOpen ? "16rem" : "4rem",
                marginTop: "2.5rem",
                width: isSidebarOpen ? "calc(100% - 16rem)" : "calc(100% - 4rem)",
            }}
        >
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Profile</h1>
                <p className="text-gray-500">Manage your account and personal information</p>
            </div>

            {/* Profile Card */}
            <div className="bg-white shadow-sm rounded-2xl border p-6 flex flex-col sm:flex-row items-center sm:items-start gap-6 max-w-4xl mx-auto hover:shadow-md transition">
                {/* Profile Picture */}
                <div className="relative">
                    <img
                        src={user.image}
                        alt="Profile"
                        className="w-32 h-32 rounded-full object-cover border-4 border-white shadow"
                    />
                    <button className="absolute bottom-0 right-0 bg-blue-600 p-2 rounded-full text-white hover:bg-blue-700 transition">
                        <Camera size={16} />
                    </button>
                </div>

                {/* Info Section */}
                <div className="flex-1 text-center sm:text-left">
                    <h2 className="text-2xl font-semibold text-gray-800">{user.name}</h2>
                    <p className="text-gray-500 mb-3">{user.role}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
                        <div className="flex items-center gap-3">
                            <Mail size={18} className="text-blue-500" />
                            <span className="text-gray-700">{user.email}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Phone size={18} className="text-green-500" />
                            <span className="text-gray-700">{user.phone}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <MapPin size={18} className="text-red-500" />
                            <span className="text-gray-700">{user.location}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Briefcase size={18} className="text-yellow-500" />
                            <span className="text-gray-700">Joined {user.joined}</span>
                        </div>
                    </div>

                    <div className="mt-6 flex flex-col sm:flex-row gap-4">
                        <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
                            Edit Profile
                        </button>
                        <button className="border border-gray-300 text-gray-700 px-5 py-2 rounded-lg hover:bg-gray-100 transition">
                            Change Password
                        </button>
                    </div>
                </div>
            </div>

            {/* Additional Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 max-w-5xl mx-auto">
                <div className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-md transition">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <User className="text-blue-500" /> Personal Info
                    </h3>
                    <p className="text-gray-600">
                        Keep your personal details up to date. This information helps personalize your experience and ensure accurate records.
                    </p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-md transition">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <Briefcase className="text-green-500" /> Account Settings
                    </h3>
                    <p className="text-gray-600">
                        Manage your account security, notifications, and preferences easily from this section.
                    </p>
                </div>
            </div>
        </section>
    );
}
}