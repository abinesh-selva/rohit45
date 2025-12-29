import Link from "next/link";
import { Twitter, Instagram, Facebook } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-navy text-gray-300 py-8 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="font-bold text-xl tracking-wider text-white">
                            <span className="text-india-blue">ROHIT</span> SHARMA
                        </Link>
                        <p className="mt-4 text-sm text-gray-400">
                            The official fan site for the Hitman of Cricket. Celebrating records, elegance, and leadership.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/about-rohit-sharma" className="hover:text-india-blue transition-colors">Biography</Link></li>
                            <li><Link href="/career" className="hover:text-india-blue transition-colors">Career Stats</Link></li>
                            <li><Link href="/gallery" className="hover:text-india-blue transition-colors">Gallery</Link></li>
                            <li><Link href="/news" className="hover:text-india-blue transition-colors">Latest News</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-white font-semibold mb-4">Stats</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/career/odi" className="hover:text-india-blue transition-colors">ODI Records</Link></li>
                            <li><Link href="/career/test" className="hover:text-india-blue transition-colors">Test Records</Link></li>
                            <li><Link href="/career/ipl" className="hover:text-india-blue transition-colors">IPL Records</Link></li>
                            <li><Link href="/stats/records" className="hover:text-india-blue transition-colors">Milestones</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-white font-semibold mb-4">Follow Rohit</h3>
                        <div className="flex space-x-4">
                            <a href="https://twitter.com/ImRo45" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#1DA1F2] transition-colors">
                                <Twitter className="h-6 w-6" />
                            </a>
                            <a href="https://www.instagram.com/rohitsharma45" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#E1306C] transition-colors">
                                <Instagram className="h-6 w-6" />
                            </a>
                            <a href="https://www.facebook.com/RohitSharmaOfficialPage" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#1877F2] transition-colors">
                                <Facebook className="h-6 w-6" />
                            </a>
                        </div>
                    </div>
                </div>
                <div className="mt-8 pt-8 border-t border-white/10 text-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Rohit Sharma Fan Site. All rights reserved. Unofficial Fan Website.</p>
                </div>
            </div>
        </footer>
    );
}
