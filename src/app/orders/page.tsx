"use client";

import { useState } from "react";
import { Search, Filter } from "lucide-react";

export default function Order() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;

    // Sample Orders
    const orders = [
        { id: "ORD-1001", customer: "Neeraj Sharma", amount: "₹2,499", status: "Delivered", date: "2025-10-10" },
        { id: "ORD-1002", customer: "Ravi Verma", amount: "₹1,299", status: "Pending", date: "2025-10-12" },
        { id: "ORD-1003", customer: "Anita Yadav", amount: "₹3,999", status: "Processing", date: "2025-10-13" },
        { id: "ORD-1004", customer: "Amit Patel", amount: "₹899", status: "Cancelled", date: "2025-10-14" },
        { id: "ORD-1005", customer: "Sneha Gupta", amount: "₹4,499", status: "Delivered", date: "2025-10-15" },
        { id: "ORD-1006", customer: "Raj Kumar", amount: "₹2,299", status: "Pending", date: "2025-10-16" },
        { id: "ORD-1007", customer: "Priya Das", amount: "₹5,799", status: "Processing", date: "2025-10-17" },
        { id: "ORD-1008", customer: "Vivek Singh", amount: "₹1,499", status: "Delivered", date: "2025-10-18" },
        { id: "ORD-1009", customer: "Manish Jha", amount: "₹999", status: "Cancelled", date: "2025-10-19" },
    ];

    // Filtered and Paginated
    const filteredOrders = orders.filter(
        (order) =>
            order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentOrders = filteredOrders.slice(startIndex, startIndex + itemsPerPage);

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    const getStatusBadge = (status: string) => {
        const statusStyles: Record<string, string> = {
            Delivered: "bg-green-100 text-green-800",
            Pending: "bg-yellow-100 text-yellow-800",
            Processing: "bg-blue-100 text-blue-800",
            Cancelled: "bg-red-100 text-red-800",
        };
        return (
            <span
                className={`px-2 py-1 text-xs font-semibold rounded-full ${statusStyles[status] || "bg-gray-100 text-gray-800"}`}
            >
                {status}
            </span>
        );
    };

    return (
        <section
            className="transition-all duration-300 min-h-screen bg-gray-50 p-4 w-full"
        >
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Orders</h1>
                    <p className="text-gray-500">Manage and track customer orders</p>
                </div>

                <div className="flex items-center gap-3 mt-3 sm:mt-0">
                    <button className="flex items-center gap-2 border px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100">
                        <Filter size={16} /> Filters
                    </button>
                </div>
            </div>

            {/* Search */}
            <div className="relative mb-6 w-full sm:w-1/2">
                <Search
                    size={18}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                />
                <input
                    type="text"
                    placeholder="Search orders by ID or Customer..."
                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    value={searchTerm}
                    onChange={(e) => {
                        setSearchTerm(e.target.value);
                        setCurrentPage(1);
                    }}
                />
            </div>

            {/* Orders Table */}
            <div className="overflow-x-auto bg-white rounded-2xl shadow-sm border">
                <table className="min-w-full text-left text-sm text-gray-700">
                    <thead className="bg-gray-100 text-gray-600 text-sm uppercase">
                        <tr>
                            <th className="py-3 px-6">Order ID</th>
                            <th className="py-3 px-6">Customer</th>
                            <th className="py-3 px-6">Date</th>
                            <th className="py-3 px-6">Amount</th>
                            <th className="py-3 px-6">Status</th>
                            <th className="py-3 px-6 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentOrders.map((order) => (
                            <tr key={order.id} className="border-b hover:bg-gray-50">
                                <td className="py-3 px-6 font-medium">{order.id}</td>
                                <td className="py-3 px-6">{order.customer}</td>
                                <td className="py-3 px-6">{order.date}</td>
                                <td className="py-3 px-6 font-semibold">{order.amount}</td>
                                <td className="py-3 px-6">{getStatusBadge(order.status)}</td>
                                <td className="py-3 px-6 text-right">
                                    <button className="text-blue-600 hover:underline mr-3">View</button>
                                    <button className="text-red-600 hover:underline">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Empty state */}
                {filteredOrders.length === 0 && (
                    <div className="p-6 text-center text-gray-500">No orders found.</div>
                )}
            </div>

            {/* Pagination */}
            {filteredOrders.length > 0 && (
                <div className="flex justify-center items-center gap-2 mt-8">
                    <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className={`px-3 py-1 rounded-md border ${currentPage === 1
                            ? "text-gray-400 cursor-not-allowed"
                            : "text-gray-700 hover:bg-gray-100"
                            }`}
                    >
                        Prev
                    </button>

                    {[...Array(totalPages)].map((_, i) => (
                        <button
                            key={i}
                            onClick={() => handlePageChange(i + 1)}
                            className={`px-3 py-1 rounded-md border ${currentPage === i + 1
                                ? "bg-blue-600 text-white"
                                : "hover:bg-gray-100 text-gray-700"
                                }`}
                        >
                            {i + 1}
                        </button>
                    ))}

                    <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className={`px-3 py-1 rounded-md border ${currentPage === totalPages
                            ? "text-gray-400 cursor-not-allowed"
                            : "text-gray-700 hover:bg-gray-100"
                            }`}
                    >
                        Next
                    </button>
                </div>
            )}
        </section>
    );
}
