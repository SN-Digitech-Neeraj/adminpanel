"use client";
import { useState } from "react";
import { Switch } from "@headlessui/react";
import { Bell, Shield, User, Globe } from "lucide-react";

export default function Settings() {
    const [notifications, setNotifications] = useState(true);
    const [darkMode, setDarkMode] = useState(false);
    const [language, setLanguage] = useState("en");

    return (
        <section className="min-h-screen bg-gray-50 p-6 md:p-12 w-full">
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Page Header */}
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Settings</h1>
                    <p className="text-gray-500 mt-1">Manage your account preferences and system options</p>
                </div>

                {/* Profile Settings */}
                <div className="bg-white shadow-sm rounded-2xl p-6 border border-gray-200">
                    <div className="flex items-center gap-3 mb-4">
                        <User className="text-blue-500" />
                        <h2 className="text-xl font-semibold text-gray-700">Profile Settings</h2>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-gray-600 mb-1">Full Name</label>
                            <input
                                type="text"
                                placeholder="Enter your name"
                                className="w-full border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 p-2"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-600 mb-1">Email</label>
                            <input
                                type="email"
                                placeholder="you@example.com"
                                className="w-full border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 p-2"
                            />
                        </div>
                    </div>
                </div>

                {/* Security Settings */}
                <div className="bg-white shadow-sm rounded-2xl p-6 border border-gray-200">
                    <div className="flex items-center gap-3 mb-4">
                        <Shield className="text-green-500" />
                        <h2 className="text-xl font-semibold text-gray-700">Security</h2>
                    </div>

                    <div className="space-y-3">
                        <button className="w-full sm:w-auto bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                            Change Password
                        </button>
                        <button className="w-full sm:w-auto border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-100 transition">
                            Enable 2FA
                        </button>
                    </div>
                </div>

                {/* Notification Settings */}
                <div className="bg-white shadow-sm rounded-2xl p-6 border border-gray-200">
                    <div className="flex items-center gap-3 mb-4">
                        <Bell className="text-yellow-500" />
                        <h2 className="text-xl font-semibold text-gray-700">Notifications</h2>
                    </div>

                    <div className="flex items-center justify-between">
                        <p className="text-gray-700">Email Notifications</p>
                        <Switch
                            checked={notifications}
                            onChange={setNotifications}
                            className={`${notifications ? "bg-blue-600" : "bg-gray-300"
                                } relative inline-flex h-6 w-11 items-center rounded-full transition`}
                        >
                            <span
                                className={`${notifications ? "translate-x-6" : "translate-x-1"
                                    } inline-block h-4 w-4 transform rounded-full bg-white transition`}
                            />
                        </Switch>
                    </div>
                </div>

                {/* Language & Appearance */}
                <div className="bg-white shadow-sm rounded-2xl p-6 border border-gray-200">
                    <div className="flex items-center gap-3 mb-4">
                        <Globe className="text-purple-500" />
                        <h2 className="text-xl font-semibold text-gray-700">Appearance & Language</h2>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-gray-600 mb-1">Language</label>
                            <select
                                value={language}
                                onChange={(e) => setLanguage(e.target.value)}
                                className="w-full border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 p-2"
                            >
                                <option value="en">English</option>
                                <option value="hi">Hindi</option>
                                <option value="es">Spanish</option>
                            </select>
                        </div>

                        <div className="flex items-center justify-between mt-2 sm:mt-7">
                            <p className="text-gray-700">Dark Mode</p>
                            <Switch
                                checked={darkMode}
                                onChange={setDarkMode}
                                className={`${darkMode ? "bg-gray-800" : "bg-gray-300"
                                    } relative inline-flex h-6 w-11 items-center rounded-full transition`}
                            >
                                <span
                                    className={`${darkMode ? "translate-x-6" : "translate-x-1"
                                        } inline-block h-4 w-4 transform rounded-full bg-white transition`}
                                />
                            </Switch>
                        </div>
                    </div>
                </div>

                {/* Save Button */}
                <div className="flex justify-end">
                    <button className="bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-700 transition font-medium shadow">
                        Save Changes
                    </button>
                </div>
            </div>
        </section>
    );
}
