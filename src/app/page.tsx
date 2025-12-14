"use client";

import { useState } from "react";
import {
    Users,
    ShoppingBag,
    DollarSign,
    Package,
    Search,
} from "lucide-react";
import {
    LineChart,
    Line,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Legend,
} from "recharts";
import { motion } from "framer-motion";

export default function Dashboard() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    // === Dummy Data ===
    const stats = [
        { title: "Total Users", value: "1,254", icon: <Users className="text-blue-600" size={26} /> },
        { title: "Orders", value: "342", icon: <ShoppingBag className="text-green-600" size={26} /> },
        { title: "Revenue", value: "₹2.8L", icon: <DollarSign className="text-yellow-600" size={26} /> },
        { title: "Products", value: "98", icon: <Package className="text-purple-600" size={26} /> },
    ];

    const revenueData = [
        { month: "Jan", revenue: 40 },
        { month: "Feb", revenue: 70 },
        { month: "Mar", revenue: 60 },
        { month: "Apr", revenue: 85 },
        { month: "May", revenue: 100 },
        { month: "Jun", revenue: 65 },
    ];

    const salesData = [
        { product: "Mobiles", sales: 200 },
        { product: "Laptops", sales: 150 },
        { product: "Accessories", sales: 100 },
        { product: "TVs", sales: 80 },
    ];

    const trafficData = [
        { name: "Organic", value: 55 },
        { name: "Social", value: 25 },
        { name: "Referral", value: 15 },
        { name: "Email", value: 5 },
    ];
    const COLORS = ["#2563eb", "#16a34a", "#f59e0b", "#7c3aed"];

    const activities = [
        { id: 1, user: "Neeraj Sharma", action: "placed an order", date: "2 hours ago" },
        { id: 2, user: "Ravi Verma", action: "added a new product", date: "5 hours ago" },
        { id: 3, user: "Anita Yadav", action: "updated category list", date: "1 day ago" },
        { id: 4, user: "Amit Patel", action: "deleted a product", date: "2 days ago" },
        { id: 5, user: "Sneha Gupta", action: "processed a refund", date: "3 days ago" },
    ];

    const filteredActivities = activities.filter(
        (item) =>
            item.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.action.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <section
            className="transition-all duration-300 bg-gray-50 p-4 overflow-y-auto h-screen mb-8"
        >
            {/* Header */}
            <motion.div
                className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
                    <p className="text-gray-500">Welcome back, Admin 👋</p>
                </div>
            </motion.div>

            {/* Stat Cards */}
            <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ staggerChildren: 0.15, delayChildren: 0.2 }}
            >
                {stats.map((stat, index) => (
                    <motion.div
                        key={index}
                        className="flex items-center justify-between p-5 bg-white shadow-sm rounded-2xl border hover:shadow-md transition"
                        whileHover={{ scale: 1.03 }}
                    >
                        <div>
                            <h3 className="text-gray-500 text-sm">{stat.title}</h3>
                            <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                        </div>
                        <div className="bg-gray-100 p-3 rounded-full">{stat.icon}</div>
                    </motion.div>
                ))}
            </motion.div>

            {/* Charts Section */}
            <motion.div
                className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
            >
                {/* Revenue Line Chart */}
                <motion.div
                    className="bg-white rounded-2xl shadow-sm border p-4"
                    whileHover={{ scale: 1.01 }}
                >
                    <h2 className="text-lg font-semibold text-gray-700 mb-3">Revenue Growth</h2>
                    <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={revenueData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Line
                                type="monotone"
                                dataKey="revenue"
                                stroke="#2563eb"
                                strokeWidth={3}
                                dot={{ r: 5 }}
                                activeDot={{ r: 7 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </motion.div>

                {/* Sales Bar Chart */}
                <motion.div
                    className="bg-white rounded-2xl shadow-sm border p-4"
                    whileHover={{ scale: 1.01 }}
                >
                    <h2 className="text-lg font-semibold text-gray-700 mb-3">Category Sales</h2>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={salesData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="product" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="sales" fill="#16a34a" radius={[6, 6, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>

                {/* Traffic Pie Chart */}
                <motion.div
                    className="bg-white rounded-2xl shadow-sm border p-4"
                    whileHover={{ scale: 1.01 }}
                >
                    <h2 className="text-lg font-semibold text-gray-700 mb-3">Traffic Sources</h2>
                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie
                                data={trafficData}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                outerRadius={80}
                                label
                            >
                                {trafficData.map((_, i) => (
                                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </motion.div>
            </motion.div>

            {/* Search + Activity Table */}
            <motion.div
                className="relative mb-6 w-full sm:w-1/2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
            >
                <Search
                    size={18}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                />
                <input
                    type="text"
                    placeholder="Search activity..."
                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </motion.div>

            <motion.div
                className="overflow-x-auto bg-white rounded-2xl shadow-sm border mb-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                <table className="min-w-full text-left text-sm text-gray-700">
                    <thead className="bg-gray-100 text-gray-600 text-sm uppercase">
                        <tr>
                            <th className="py-3 px-6">User</th>
                            <th className="py-3 px-6">Action</th>
                            <th className="py-3 px-6">Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredActivities.map((item) => (
                            <tr key={item.id} className="border-b hover:bg-gray-50">
                                <td className="py-3 px-6 font-medium">{item.user}</td>
                                <td className="py-3 px-6">{item.action}</td>
                                <td className="py-3 px-6 text-gray-500">{item.date}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {filteredActivities.length === 0 && (
                    <div className="p-6 text-center text-gray-500">No activity found.</div>
                )}
            </motion.div>
        </section>
    );
}
