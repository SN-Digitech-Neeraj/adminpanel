"use client";

import { useState } from "react";
import {
    Download,
    FileText,
    BarChart3,
    Calendar,
    Filter,
} from "lucide-react";
import {
    BarChart,
    Bar,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    Legend,
    PieChart,
    Pie,
    Cell,
} from "recharts";

export default function Reports() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [dateRange, setDateRange] = useState("This Month");

    // Mock Data for Charts & Table
    const revenueData = [
        { month: "Jan", sales: 40000, profit: 12000 },
        { month: "Feb", sales: 48000, profit: 16000 },
        { month: "Mar", sales: 53000, profit: 20000 },
        { month: "Apr", sales: 60000, profit: 24000 },
        { month: "May", sales: 72000, profit: 28000 },
    ];

    const categoryData = [
        { name: "Electronics", value: 40000 },
        { name: "Fashion", value: 32000 },
        { name: "Books", value: 12000 },
        { name: "Home", value: 18000 },
    ];

    const COLORS = ["#3b82f6", "#22c55e", "#facc15", "#f97316"];

    const reports = [
        {
            id: 1,
            name: "Monthly Sales Report",
            type: "Sales",
            date: "Oct 2025",
            status: "Completed",
        },
        {
            id: 2,
            name: "Product Performance Report",
            type: "Inventory",
            date: "Oct 2025",
            status: "In Progress",
        },
        {
            id: 3,
            name: "Customer Insights Report",
            type: "Users",
            date: "Sept 2025",
            status: "Completed",
        },
    ];

    return (
        <section
            className="transition-all duration-300 min-h-screen bg-gray-50 p-4 overflow-y-auto mb-8"
        >
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Reports</h1>
                    <p className="text-gray-500">Generate and view business reports</p>
                </div>
                <div className="flex gap-3 mt-4 sm:mt-0">
                    <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                        <Download size={16} /> Download CSV
                    </button>
                    <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
                        <FileText size={16} /> Download PDF
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white border rounded-2xl p-4 mb-8 shadow-sm flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-gray-700 font-medium">
                    <Calendar size={18} className="text-blue-600" />
                    <span>Selected Range:</span>
                    <select
                        value={dateRange}
                        onChange={(e) => setDateRange(e.target.value)}
                        className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-blue-400 outline-none"
                    >
                        <option>This Week</option>
                        <option>This Month</option>
                        <option>Last Month</option>
                        <option>This Year</option>
                    </select>
                </div>

                <button className="flex items-center gap-2 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition">
                    <Filter size={16} /> Apply Filter
                </button>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Bar Chart */}
                <div className="bg-white p-5 rounded-2xl border shadow-sm hover:shadow-md transition">
                    <h2 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <BarChart3 className="text-blue-500" /> Sales & Profit Overview
                    </h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={revenueData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="sales" fill="#3b82f6" />
                            <Bar dataKey="profit" fill="#22c55e" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Pie Chart */}
                <div className="bg-white p-5 rounded-2xl border shadow-sm hover:shadow-md transition">
                    <h2 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <BarChart3 className="text-purple-500" /> Revenue by Category
                    </h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={categoryData}
                                cx="50%"
                                cy="50%"
                                outerRadius={100}
                                labelLine={false}
                                label={({ name, percent }) =>
                                    `${name} ${(percent * 100).toFixed(0)}%`
                                }
                                dataKey="value"
                            >
                                {categoryData.map((entry, index) => (
                                    <Cell
                                        key={`cell-${index}`}
                                        fill={COLORS[index % COLORS.length]}
                                    />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Reports Table */}
            <div className="bg-white border rounded-2xl shadow-sm hover:shadow-md transition overflow-x-auto">
                <table className="min-w-full text-left text-sm text-gray-700">
                    <thead className="bg-gray-100 text-gray-600 uppercase">
                        <tr>
                            <th className="py-3 px-6">Report Name</th>
                            <th className="py-3 px-6">Type</th>
                            <th className="py-3 px-6">Date</th>
                            <th className="py-3 px-6">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {reports.map((report) => (
                            <tr key={report.id} className="border-b hover:bg-gray-50">
                                <td className="py-3 px-6 font-medium">{report.name}</td>
                                <td className="py-3 px-6">{report.type}</td>
                                <td className="py-3 px-6">{report.date}</td>
                                <td className="py-3 px-6">
                                    <span
                                        className={`px-3 py-1 text-xs font-semibold rounded-full ${report.status === "Completed"
                                            ? "bg-green-100 text-green-700"
                                            : "bg-yellow-100 text-yellow-700"
                                            }`}
                                    >
                                        {report.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
