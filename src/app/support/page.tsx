"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, HelpCircle, MessageCircle } from "lucide-react";

export default function Support() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 3000); // reset after 3s
        setFormData({ name: "", email: "", message: "" });
    };

    const faqs = [
        {
            question: "How can I reset my password?",
            answer: "Go to your Profile settings, click 'Change Password', and follow the steps.",
        },
        {
            question: "How do I download reports?",
            answer: "Navigate to the Reports page, choose a date range, and click 'Download CSV' or 'Download PDF'.",
        },
        {
            question: "Can I update my billing info?",
            answer: "Yes, you can manage your billing details under the Account Settings section in your Profile.",
        },
    ];

    return (
        <section
            className="transition-all duration-300 min-h-screen bg-gray-50 p-4 overflow-y-auto mb-8"
        >
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Support</h1>
                <p className="text-gray-500">Need help? We’re here to assist you.</p>
            </div>

            {/* Contact Info */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
                <div className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-md transition">
                    <Mail className="text-blue-600 mb-2" size={26} />
                    <h3 className="font-semibold text-gray-800 mb-1">Email</h3>
                    <p className="text-gray-600">support@example.com</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-md transition">
                    <Phone className="text-green-600 mb-2" size={26} />
                    <h3 className="font-semibold text-gray-800 mb-1">Phone</h3>
                    <p className="text-gray-600">+91 98765 43210</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-md transition">
                    <MapPin className="text-purple-600 mb-2" size={26} />
                    <h3 className="font-semibold text-gray-800 mb-1">Office</h3>
                    <p className="text-gray-600">Jhansi, Uttar Pradesh, India</p>
                </div>
            </div>

            {/* FAQ Section */}
            <div className="bg-white p-6 rounded-2xl border shadow-sm hover:shadow-md transition mb-10">
                <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <HelpCircle className="text-yellow-500" /> Frequently Asked Questions
                </h2>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <details key={index} className="group border rounded-lg p-4">
                            <summary className="cursor-pointer flex justify-between items-center text-gray-800 font-medium">
                                {faq.question}
                                <span className="text-blue-500 group-open:rotate-180 transition-transform">▼</span>
                            </summary>
                            <p className="text-gray-600 mt-2">{faq.answer}</p>
                        </details>
                    ))}
                </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-6 rounded-2xl border shadow-sm hover:shadow-md transition max-w-3xl mx-auto">
                <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <MessageCircle className="text-blue-500" /> Send Us a Message
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Name</label>
                        <input
                            type="text"
                            placeholder="Your Name"
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Email</label>
                        <input
                            type="email"
                            placeholder="you@example.com"
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Message</label>
                        <textarea
                            placeholder="Describe your issue or question..."
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none h-28 resize-none"
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                        <Send size={16} /> Submit Ticket
                    </button>

                    {isSubmitted && (
                        <p className="text-green-600 text-sm mt-2">
                            ✅ Your message has been sent! We'll get back to you shortly.
                        </p>
                    )}
                </form>
            </div>
        </section>
    );
}
