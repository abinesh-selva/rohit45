import Link from "next/link";
import { ArrowRight } from "lucide-react";
import StatsDisplay from "@/components/StatsDisplay";

export const metadata = {
    title: "Career - Rohit Sharma",
    description: "Explore the illustrious career of Rohit Sharma across all formats.",
};

export default function CareerPage() {
    const formats = [
        { name: "ODI Career", href: "/career/odi", desc: "The format where he acts as a giant.", stats: "264 Highest Score" },
        { name: "Test Career", href: "/career/test", desc: "A redefined opener in the longest format.", stats: "212 Highest Score" },
        { name: "T20I Career", href: "/career/t20i", desc: "World Cup winning captain and leading run-scorer.", stats: "T20 World Cup Winner" },
        { name: "IPL Career", href: "/career/ipl", desc: "One of the most successful IPL captains ever.", stats: "5 Titles" },
    ];

    return (
        <div className="bg-white min-h-screen pb-20">
            <div className="bg-navy py-16 text-center text-white">
                <h1 className="text-4xl font-bold tracking-tight">Career Roadmap</h1>
                <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                    From a promising talent in Mumbai to the captain of India.
                    Explore the journey of the Hitman across formats.
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
                {/* Live Stats Section */}
                <div className="mb-12">
                    <h2 className="text-2xl font-bold text-navy mb-6">Live Form Check</h2>
                    <StatsDisplay />
                </div>

                {/* Career Links Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                    {formats.map((format) => (
                        <Link key={format.name} href={format.href} className="group block">
                            <div className="bg-off-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-all duration-300 transform group-hover:-translate-y-1 h-full flex flex-col justify-between">
                                <div>
                                    <h3 className="text-2xl font-bold text-navy mb-2 group-hover:text-india-blue transition-colors">
                                        {format.name}
                                    </h3>
                                    <p className="text-gray-600 mb-6">{format.desc}</p>
                                </div>
                                <div>
                                    <div className="bg-white inline-block px-3 py-1 rounded-full text-xs font-mono text-gray-500 mb-4 border border-gray-100">
                                        Highlight: {format.stats}
                                    </div>
                                    <span className="text-india-blue font-semibold flex items-center mt-auto">
                                        View Details <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
