"use client";

import { useState } from "react";
import { Plus, Search, Tag } from "lucide-react";

export default function ProductList() {
    // Sidebar toggle state (in real app, pass from layout)
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    // Search + Pagination
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;

    // Dummy product data
    const products = [
        { id: 1, name: "Apple iPhone 15", category: "Mobiles", price: "₹79,999" },
        { id: 2, name: "Samsung Galaxy S24", category: "Mobiles", price: "₹74,999" },
        { id: 3, name: "Sony WH-1000XM5", category: "Headphones", price: "₹29,999" },
        { id: 4, name: "Dell XPS 13", category: "Laptops", price: "₹99,999" },
        { id: 5, name: "MacBook Pro M3", category: "Laptops", price: "₹1,69,999" },
        { id: 6, name: "Boat Rockerz 450", category: "Headphones", price: "₹1,999" },
        { id: 7, name: "Asus ROG Phone 8", category: "Mobiles", price: "₹89,999" },
        { id: 8, name: "HP Spectre x360", category: "Laptops", price: "₹1,29,999" },
        { id: 9, name: "JBL Tune 760NC", category: "Headphones", price: "₹8,999" },
        { id: 10, name: "OnePlus 12R", category: "Mobiles", price: "₹45,999" },
        { id: 11, name: "Lenovo Yoga 9i", category: "Laptops", price: "₹1,39,999" },
        { id: 12, name: "Nothing Ear 2", category: "Headphones", price: "₹11,999" },
    ];

    // Filter by search
    const filteredProducts = products.filter((p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Pagination logic
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentItems = filteredProducts.slice(
        startIndex,
        startIndex + itemsPerPage
    );

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    return (
        <section
            className="transition-all duration-300 min-h-screen bg-gray-50 p-4  w-[calc(100%-4rem)] mx-auto"
        >
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Product List</h1>
                    <p className="text-gray-500">Manage all your products here</p>
                </div>

                <div className="flex items-center gap-3 mt-3 sm:mt-0 sm:ml-4">
                    <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                        <Plus size={18} /> Add Product
                    </button>

                    <button className="flex items-center gap-2 border px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100">
                        <Tag size={16} /> All Categories
                    </button>
                </div>
            </div>

            {/* Search Bar */}
            <div className="relative mb-6 w-full sm:w-1/2">
                <Search
                    size={18}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                />
                <input
                    type="text"
                    placeholder="Search products..."
                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    value={searchTerm}
                    onChange={(e) => {
                        setSearchTerm(e.target.value);
                        setCurrentPage(1); // reset page on search
                    }}
                />
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {currentItems.map((product) => (
                    <div
                        key={product.id}
                        className="bg-white shadow-sm border rounded-2xl p-5 hover:shadow-md transition-shadow"
                    >
                        <h2 className="font-semibold text-lg text-gray-800">{product.name}</h2>
                        <p className="text-sm text-gray-500">
                            Category: <span className="font-medium">{product.category}</span>
                        </p>
                        <p className="text-lg font-bold text-gray-900 mt-2">{product.price}</p>

                        <div className="flex justify-between mt-4">
                            <button className="bg-blue-600 text-white px-4 py-1.5 rounded-md hover:bg-blue-700">
                                Edit
                            </button>
                            <button className="bg-red-500 text-white px-4 py-1.5 rounded-md hover:bg-red-600">
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* No Results */}
            {filteredProducts.length === 0 && (
                <p className="text-gray-500 mt-10 text-center">No products found.</p>
            )}

            {/* Pagination */}
            {filteredProducts.length > 0 && (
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
