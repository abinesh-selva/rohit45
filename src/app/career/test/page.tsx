import statsData from "@/data/stats.json";
import StatsDisplay from "@/components/StatsDisplay";

export const metadata = {
    title: "Test Career - Rohit Sharma",
    description: "Statistics and achievements of Rohit Sharma in Test Cricket.",
};

export default function TestCareerPage() {
    const stats = statsData.career.test;

    return (
        <div className="bg-white min-h-screen pb-20">
            <div className="bg-navy py-16 text-center text-white">
                <h1 className="text-4xl font-bold tracking-tight">Test Cricket Career</h1>
                <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                    The Modern Test Opener. From middle-order promise to top-order dominance.
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">

                {/* Narrative Section */}
                <div className="bg-white rounded-xl shadow-xl p-8 mb-8">
                    <h2 className="text-2xl font-bold text-navy mb-4">Redefining the Role</h2>
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                        Rohit Sharma's Test career is a tale of two halves. Initially a middle-order batter, his transformation into an opener in 2019 unlocked his true potential. He became India's most consistent batter in difficult conditions, scoring centuries in India and overseas (including a famous 127 at The Oval).
                    </p>

                    <div className="grid md:grid-cols-2 gap-8 mt-8 border-t border-gray-100 pt-8">
                        <div>
                            <h3 className="text-lg font-bold text-navy mb-3 flex items-center">
                                <span className="w-1 h-6 bg-india-blue mr-3 rounded-full"></span>
                                Key Highlights
                            </h3>
                            <ul className="space-y-3 text-gray-600 text-sm leading-relaxed">
                                <li><strong>Debut:</strong> 177 vs West Indies (2013) - Century on debut.</li>
                                <li><strong>Rebirth as Opener:</strong> 2019 vs South Africa (Twin Centuries).</li>
                                <li><strong>Overseas Succcess:</strong> Crucial runs in England (2021) and Australia (2020/21).</li>
                                <li><strong>Captaincy:</strong> Led India to the WTC Final (2023).</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-lg font-bold text-navy mb-3 flex items-center">
                                <span className="w-1 h-6 bg-gold mr-3 rounded-full"></span>
                                Playing Style
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                Known for his "daddy hundreds", Rohit brings his limited-overs shot-making to the longest format but tempers it with rock-solid defense. His ability to leave the ball and then attack spinners makes him a complete Test batter.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Live Stats Integration */}
                <div className="mb-12">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold text-navy">Live Statistics</h2>
                    </div>
                    <StatsDisplay format="test" />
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
