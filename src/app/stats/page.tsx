import Link from "next/link";
import { ArrowRight, BarChart3 } from "lucide-react";

export default function StatsPage() {
    return (
        <div className="bg-white min-h-screen">
            <div className="bg-navy py-16 text-center text-white">
                <h1 className="text-4xl font-bold tracking-tight">Statistics</h1>
                <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                    The numbers that define the Hitman's dominance.
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid md:grid-cols-3 gap-8">
                    <Link href="/stats/batting" className="group block">
                        <div className="bg-off-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-all duration-300 transform group-hover:-translate-y-1">
                            <BarChart3 className="h-8 w-8 text-india-blue mb-4" />
                            <h3 className="text-xl font-bold text-navy mb-2 group-hover:text-india-blue transition-colors">
                                Batting Stats
                            </h3>
                            <p className="text-gray-600 mb-6">Detailed batting records across ODI, Test, and T20Is.</p>
                            <span className="text-india-blue font-semibold inline-flex items-center">
                                View Data <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                            </span>
                        </div>
                    </Link>
                    <Link href="/stats/records" className="group block">
                        <div className="bg-off-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-all duration-300 transform group-hover:-translate-y-1">
                            <div className="text-gold font-bold text-2xl mb-4">🏆</div>
                            <h3 className="text-xl font-bold text-navy mb-2 group-hover:text-india-blue transition-colors">
                                Records & Achievements
                            </h3>
                            <p className="text-gray-600 mb-6">List of world records held by Rohit Sharma.</p>
                            <span className="text-india-blue font-semibold inline-flex items-center">
                                View Records <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                            </span>
                        </div>
                    </Link>
                    <Link href="/stats/format-comparison" className="group block">
                        <div className="bg-off-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-all duration-300 transform group-hover:-translate-y-1">
                            <div className="text-navy font-bold text-2xl mb-4">VS</div>
                            <h3 className="text-xl font-bold text-navy mb-2 group-hover:text-india-blue transition-colors">
                                Format Comparison
                            </h3>
                            <p className="text-gray-600 mb-6">Compare performance across different formats.</p>
                            <span className="text-india-blue font-semibold inline-flex items-center">
                                Compare <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                            </span>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    );
}
