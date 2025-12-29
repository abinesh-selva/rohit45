import newsData from "@/data/news.json";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function NewsPage() {
    return (
        <div className="bg-white min-h-screen pb-20">
            <div className="bg-navy py-16 text-center text-white">
                <h1 className="text-4xl font-bold tracking-tight">Latest News</h1>
                <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                    Keep up with the latest updates from Rohit Sharma.
                </p>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
                <div className="space-y-6">
                    {newsData.map((item) => (
                        <div key={item.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-semibold text-india-blue uppercase">{item.category}</span>
                                <span className="text-sm text-gray-500">{item.date}</span>
                            </div>
                            <h2 className="text-2xl font-bold text-navy mb-3">{item.title}</h2>
                            <p className="text-gray-600 mb-4">{item.summary}</p>
                            {/* In a real app, this would link to a dynamic route like /news/[id] */}
                            <Link href={`/news/${item.id}`} className="text-navy font-medium inline-flex items-center hover:text-india-blue cursor-pointer transition-colors">
                                Read Full Story <ChevronRight className="ml-1 h-4 w-4" />
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
