"use client";

import { Mail, Twitter, Instagram, Facebook } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="bg-white min-h-screen pb-20">
            <div className="bg-navy py-16 text-center text-white">
                <h1 className="text-4xl font-bold tracking-tight">Contact Us</h1>
                <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                    We'd love to hear from fellow Hitman fans!
                </p>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
                <div className="bg-white rounded-xl shadow-xl overflow-hidden grid md:grid-cols-2">
                    <div className="p-8 bg-gray-50">
                        <h3 className="text-xl font-bold text-navy mb-4">Get in Touch</h3>
                        <p className="text-gray-600 mb-8">
                            Have a query, suggestion, or just want to share your favorite Rohit Sharma memory? Fill out the form or reach out on social media.
                        </p>
                        <div className="space-y-4">
                            <a href="mailto:contact@rohitsharma45.com" className="flex items-center text-gray-700 hover:text-india-blue transition-colors">
                                <Mail className="h-5 w-5 mr-3" />
                                contact@rohitfans.com
                            </a>
                            <div className="flex space-x-4 mt-6">
                                <a href="https://twitter.com/ImRo45" target="_blank" rel="noopener noreferrer" className="p-2 bg-white rounded-full shadow-sm hover:text-[#1DA1F2] transition-colors text-gray-500">
                                    <Twitter className="h-6 w-6" />
                                </a>
                                <a href="https://www.instagram.com/rohitsharma45" target="_blank" rel="noopener noreferrer" className="p-2 bg-white rounded-full shadow-sm hover:text-[#E1306C] transition-colors text-gray-500">
                                    <Instagram className="h-6 w-6" />
                                </a>
                                <a href="https://www.facebook.com/RohitSharmaOfficialPage" target="_blank" rel="noopener noreferrer" className="p-2 bg-white rounded-full shadow-sm hover:text-[#1877F2] transition-colors text-gray-500">
                                    <Facebook className="h-6 w-6" />
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="p-8">
                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                <input type="text" id="name" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-india-blue focus:border-india-blue" placeholder="Your Name" />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                <input type="email" id="email" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-india-blue focus:border-india-blue" placeholder="your@email.com" />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                                <textarea id="message" rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-india-blue focus:border-india-blue" placeholder="Your message..."></textarea>
                            </div>
                            <button type="submit" className="w-full bg-navy text-white px-4 py-2 rounded-md font-bold hover:bg-opacity-90 transition-colors">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
                <div className="mt-12 text-center text-gray-500 text-sm">
                    <p>Disclaimer: This is a fan-made website and is not officially affiliated with Rohit Sharma, the BCCI, or Mumbai Indians.</p>
                </div>
            </div>
        </div>
    );
}
