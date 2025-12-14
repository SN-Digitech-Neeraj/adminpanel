"use client";

import { useState } from "react";
import {
    BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from "recharts";
import { TrendingUp, Users, DollarSign, ShoppingBag } from "lucide-react";

export default function Analytics() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    // 📊 Mock data
    const monthlyData = [
        { month: "Jan", users: 4000, revenue: 2400 },
        { month: "Feb", users: 3000, revenue: 1398 },
        { month: "Mar", users: 2000, revenue: 9800 },
        { month: "Apr", users: 2780, revenue: 3908 },
        { month: "May", users: 1890, revenue: 4800 },
        { month: "Jun", users: 2390, revenue: 3800 },
        { month: "Jul", users: 3490, revenue: 4300 },
    ];

    const salesData = [
        { name: "Electronics", value: 400 },
        { name: "Clothing", value: 300 },
        { name: "Home Decor", value: 300 },
        { name: "Other", value: 200 },
    ];

    const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"];

    return (
        <section
            className="transition-all duration-300 min-h-screen bg-gray-50 p-4 overflow-y-auto mb-8"
        >
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Analytics</h1>
                <p className="text-gray-500">Insights into your platform’s performance</p>
            </div>

            {/* Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-md transition flex items-center gap-4">
                    <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
                        <Users size={26} />
                    </div>
                    <div>
                        <h3 className="text-gray-500 text-sm">Total Users</h3>
                        <p className="text-2xl font-semibold text-gray-800">12,480</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-md transition flex items-center gap-4">
                    <div className="bg-green-100 text-green-600 p-3 rounded-xl">
                        <DollarSign size={26} />
                    </div>
                    <div>
                        <h3 className="text-gray-500 text-sm">Revenue</h3>
                        <p className="text-2xl font-semibold text-gray-800">$58,230</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-md transition flex items-center gap-4">
                    <div className="bg-yellow-100 text-yellow-600 p-3 rounded-xl">
                        <ShoppingBag size={26} />
                    </div>
                    <div>
                        <h3 className="text-gray-500 text-sm">Orders</h3>
                        <p className="text-2xl font-semibold text-gray-800">1,274</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-md transition flex items-center gap-4">
                    <div className="bg-purple-100 text-purple-600 p-3 rounded-xl">
                        <TrendingUp size={26} />
                    </div>
                    <div>
                        <h3 className="text-gray-500 text-sm">Growth</h3>
                        <p className="text-2xl font-semibold text-gray-800">+18.6%</p>
                    </div>
                </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* User Growth Chart */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-md transition">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">User Growth Overview</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={monthlyData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={2} />
                            <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* Revenue Breakdown */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-md transition">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">Revenue Breakdown</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={salesData}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                outerRadius={100}
                                label
                            >
                                {salesData.map((_, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Legend />
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Revenue Bar Chart */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-md transition">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Monthly Revenue</h2>
                <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={monthlyData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="revenue" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </section>
    );
}
