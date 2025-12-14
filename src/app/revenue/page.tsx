"use client";

import { useState } from "react";
import {
    LineChart,
    Line,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Legend,
    PieChart,
    Pie,
    Cell,
} from "recharts";
import { DollarSign, TrendingUp, ShoppingBag, Wallet } from "lucide-react";

export default function Revenue() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    // Sample Revenue Data
    const monthlyRevenue = [
        { month: "Jan", revenue: 40000, profit: 12000 },
        { month: "Feb", revenue: 55000, profit: 20000 },
        { month: "Mar", revenue: 47000, profit: 15000 },
        { month: "Apr", revenue: 72000, profit: 25000 },
        { month: "May", revenue: 68000, profit: 21000 },
        { month: "Jun", revenue: 83000, profit: 27000 },
        { month: "Jul", revenue: 91000, profit: 31000 },
        { month: "Aug", revenue: 87000, profit: 29000 },
        { month: "Sep", revenue: 94000, profit: 33000 },
    ];

    const categoryRevenue = [
        { name: "Electronics", value: 40000 },
        { name: "Fashion", value: 30000 },
        { name: "Home Decor", value: 20000 },
        { name: "Books", value: 10000 },
    ];

    const COLORS = ["#3b82f6", "#22c55e", "#facc15", "#f97316"];

    return (
        <section
            className="transition-all duration-300 h-screen bg-gray-50 p-4 overflow-y-auto mb-16"

        >
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Revenue Analytics</h1>
                    <p className="text-gray-500">Overview of earnings, sales, and profit trends</p>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
                <div className="flex items-center justify-between p-5 bg-white rounded-2xl border shadow-sm hover:shadow-md">
                    <div>
                        <h3 className="text-gray-500 text-sm">Total Revenue</h3>
                        <p className="text-2xl font-bold text-gray-800">₹9.4L</p>
                    </div>
                    <DollarSign className="text-green-600" size={28} />
                </div>
                <div className="flex items-center justify-between p-5 bg-white rounded-2xl border shadow-sm hover:shadow-md">
                    <div>
                        <h3 className="text-gray-500 text-sm">Total Orders</h3>
                        <p className="text-2xl font-bold text-gray-800">2,384</p>
                    </div>
                    <ShoppingBag className="text-blue-600" size={28} />
                </div>
                <div className="flex items-center justify-between p-5 bg-white rounded-2xl border shadow-sm hover:shadow-md">
                    <div>
                        <h3 className="text-gray-500 text-sm">Net Profit</h3>
                        <p className="text-2xl font-bold text-gray-800">₹3.3L</p>
                    </div>
                    <Wallet className="text-yellow-600" size={28} />
                </div>
                <div className="flex items-center justify-between p-5 bg-white rounded-2xl border shadow-sm hover:shadow-md">
                    <div>
                        <h3 className="text-gray-500 text-sm">Growth Rate</h3>
                        <p className="text-2xl font-bold text-gray-800">+12.4%</p>
                    </div>
                    <TrendingUp className="text-purple-600" size={28} />
                </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Line Chart */}
                <div className="bg-white p-5 rounded-2xl border shadow-sm hover:shadow-md">
                    <h2 className="text-lg font-semibold mb-3 text-gray-700">Monthly Revenue & Profit</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={monthlyRevenue}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} />
                            <Line type="monotone" dataKey="profit" stroke="#22c55e" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* Bar Chart */}
                <div className="bg-white p-5 rounded-2xl border shadow-sm hover:shadow-md">
                    <h2 className="text-lg font-semibold mb-3 text-gray-700">Revenue Comparison by Month</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={monthlyRevenue}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="revenue" fill="#3b82f6" />
                            <Bar dataKey="profit" fill="#22c55e" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Pie Chart */}
                <div className="bg-white p-5 rounded-2xl border shadow-sm hover:shadow-md lg:col-span-2">
                    <h2 className="text-lg font-semibold mb-3 text-gray-700">Revenue by Category</h2>
                    <ResponsiveContainer width="100%" height={350}>
                        <PieChart>
                            <Pie
                                data={categoryRevenue}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }) =>
                                    `${name} ${(percent * 100).toFixed(0)}%`
                                }
                                outerRadius={120}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {categoryRevenue.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </section>
    );
}
