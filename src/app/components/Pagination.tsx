"use client";
import React from "react";

export default function Pagination({
    currentPage = 1,
    totalPages = 10,
    onPageChange = () => { },
}) {
    return (
        <div className="my-3">
            <nav className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                {/* Mobile View */}
                <div className="flex justify-between w-full sm:hidden">
                    <ul className="flex border border-gray-300 rounded-md overflow-hidden w-full">
                        <li
                            className={`page-item flex-1 ${currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
                                }`}
                        >
                            <button
                                className="w-full block px-3 py-2 text-[var(--theme-color)] bg-white border-r border-gray-300 hover:bg-gray-100"
                                disabled={currentPage === 1}
                                onClick={() => onPageChange(currentPage - 1)}
                            >
                                « Previous
                            </button>
                        </li>
                        <li
                            className={`flex-1 ${currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""
                                }`}
                        >
                            <button
                                className="w-full block px-3 py-2 text-[var(--theme-color)] bg-white hover:bg-gray-100"
                                disabled={currentPage === totalPages}
                                onClick={() => onPageChange(currentPage + 1)}
                            >
                                Next »
                            </button>
                        </li>
                    </ul>
                </div>

                {/* Desktop View */}
                <div className="hidden sm:flex sm:items-center sm:justify-between w-full">
                    <p className="text-sm text-gray-600">
                        Showing <span className="font-semibold">{currentPage}</span> of{" "}
                        <span className="font-semibold">{totalPages}</span> pages
                    </p>

                    <ul className="flex border border-gray-300 rounded-md overflow-hidden">
                        {/* Previous Button */}
                        <li>
                            <button
                                className={`block px-3 py-2 border-r border-gray-300 ${currentPage === 1
                                        ? "text-gray-400 cursor-not-allowed"
                                        : "text-[var(--theme-color)] hover:bg-gray-100"
                                    }`}
                                disabled={currentPage === 1}
                                onClick={() => onPageChange(currentPage - 1)}
                            >
                                ‹
                            </button>
                        </li>

                        {/* Page Numbers */}
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                            <li key={page}>
                                <button
                                    className={`block px-3 py-2 ${currentPage === page
                                            ? "bg-[var(--theme-color)] text-white"
                                            : "bg-white text-[var(--theme-color)] hover:bg-gray-100"
                                        }`}
                                    onClick={() => onPageChange(page)}
                                >
                                    {page}
                                </button>
                            </li>
                        ))}

                        {/* Next Button */}
                        <li>
                            <button
                                className={`block px-3 py-2 border-l border-gray-300 ${currentPage === totalPages
                                        ? "text-gray-400 cursor-not-allowed"
                                        : "text-[var(--theme-color)] hover:bg-gray-100"
                                    }`}
                                disabled={currentPage === totalPages}
                                onClick={() => onPageChange(currentPage + 1)}
                            >
                                ›
                            </button>
                        </li>
                    </ul>
                </div>
            </nav>
        </div>
    );
}
