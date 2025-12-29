import statsData from "@/data/stats.json";
import StatsDisplay from "@/components/StatsDisplay";

export const metadata = {
    title: "IPL Career - Rohit Sharma",
    description: "Detailed IPL statistics and achievements of Rohit Sharma.",
};

export default function IPLCareerPage() {
    const stats = statsData.career.ipl;

    return (
        <div className="bg-white min-h-screen pb-20">
            <div className="bg-navy py-16 text-center text-white">
                <h1 className="text-4xl font-bold tracking-tight">IPL Career</h1>
                <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                    The Hitman of Mumbai. 5-Time Champion Captain.
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">

                {/* Narrative Section */}
                <div className="bg-white rounded-xl shadow-xl p-8 mb-8">
                    <h2 className="text-2xl font-bold text-navy mb-4">Legend of the League</h2>
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                        Rohit Sharma's IPL journey is a masterclass in leadership and consistency. From a promising youngster at Deccan Chargers (winning the 2009 title) to becoming the face of Mumbai Indians, he has done it all. As captain, he transformed MI into a dynasty, winning 5 titles in 8 years.
                    </p>

                    <div className="grid md:grid-cols-2 gap-8 mt-8 border-t border-gray-100 pt-8">
                        <div>
                            <h3 className="text-lg font-bold text-navy mb-3 flex items-center">
                                <span className="w-1 h-6 bg-india-blue mr-3 rounded-full"></span>
                                Key Stats
                            </h3>
                            <ul className="space-y-3 text-gray-600 text-sm leading-relaxed">
                                <li><strong>Matches Played:</strong> 250+ matches.</li>
                                <li><strong>Run Machine:</strong> 6,600+ runs, making him one of the highest run-getters in IPL history.</li>
                                <li><strong>Centuries:</strong> 2 IPL centuries.</li>
                                <li><strong>Hat-trick:</strong> A rare hat-trick against Mumbai Indians in 2009 (while playing for Deccan Chargers).</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-lg font-bold text-navy mb-3 flex items-center">
                                <span className="w-1 h-6 bg-gold mr-3 rounded-full"></span>
                                Captaincy Record
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                Rohit Sharma is arguably the most successful captain in IPL history alongside MS Dhoni. His calm demeanor, tactical brilliance, and ability to back players have been central to Mumbai Indians' unmatched success.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Live Stats Integration */}
                <div className="mb-12">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold text-navy">Live Statistics</h2>
                    </div>
                    <StatsDisplay format="ipl" />
                    <p className="text-sm text-gray-500 mt-2 italic">* Live data pulled from official cricket databases.</p>
                </div>

                {/* Detailed Breakdown */}
                <h2 className="text-2xl font-bold text-navy mb-6">Statistical Deep Dive</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-off-white rounded-xl p-6 border border-gray-200">
                        <h3 className="text-md font-bold text-gray-500 uppercase tracking-wider mb-4">Milestones</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-gray-700">Highest Score</span>
                                <span className="font-mono font-bold text-navy text-xl">{stats.highScore}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-700">100s</span>
                                <span className="font-mono font-bold text-navy text-xl">{stats.centuries}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-700">50s</span>
                                <span className="font-mono font-bold text-navy text-xl">{stats.fifties}</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-off-white rounded-xl p-6 border border-gray-200">
                        <h3 className="text-md font-bold text-gray-500 uppercase tracking-wider mb-4">Boundaries</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-gray-700">Fours</span>
                                <span className="font-mono font-bold text-navy text-xl">{stats.fours.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-700">Sixes</span>
                                <span className="font-mono font-bold text-navy text-xl">{stats.sixes}</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-off-white rounded-xl p-6 border border-gray-200">
                        <h3 className="text-md font-bold text-gray-500 uppercase tracking-wider mb-4">Ratio</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-gray-700">Average</span>
                                <span className="font-mono font-bold text-navy text-xl">{stats.average}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-700">Strike Rate</span>
                                <span className="font-mono font-bold text-navy text-xl">{stats.strikeRate}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
