import statsData from "@/data/stats.json";
import StatsDisplay from "@/components/StatsDisplay";

export const metadata = {
    title: "T20I Career - Rohit Sharma",
    description: "Detailed T20 International statistics and achievements of Rohit Sharma.",
};

export default function T20ICareerPage() {
    const stats = statsData.career.t20i;

    return (
        <div className="bg-white min-h-screen pb-20">
            <div className="bg-navy py-16 text-center text-white">
                <h1 className="text-4xl font-bold tracking-tight">T20I Career (Retired)</h1>
                <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                    The Leader. The Legend. The World Cup Winning Captain.
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">

                {/* Narrative Section */}
                <div className="bg-white rounded-xl shadow-xl p-8 mb-8">
                    <h2 className="text-2xl font-bold text-navy mb-4">A T20 Titan</h2>
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                        Rohit Sharma's T20I career is defined by longevity and dominance. He was part of India's inaugural T20 World Cup win in 2007 and captained the team to the title in 2024, fittingly retiring from the format on a high. He is the leading run-scorer in T20Js and holds the record for the most centuries (5).
                    </p>

                    <div className="grid md:grid-cols-2 gap-8 mt-8 border-t border-gray-100 pt-8">
                        <div>
                            <h3 className="text-lg font-bold text-navy mb-3 flex items-center">
                                <span className="w-1 h-6 bg-india-blue mr-3 rounded-full"></span>
                                Career Highs
                            </h3>
                            <ul className="space-y-3 text-gray-600 text-sm leading-relaxed">
                                <li><strong>Global Dominance:</strong> Only player to feature in every T20 World Cup from 2007 to 2024.</li>
                                <li><strong>Highest Score:</strong> 121* vs Afghanistan (2024).</li>
                                <li><strong>Fastest Century:</strong> 35 balls vs Sri Lanka (Joint Fastest).</li>
                                <li><strong>Six Hitting:</strong> Most sixes in T20 Internationals (over 200).</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-lg font-bold text-navy mb-3 flex items-center">
                                <span className="w-1 h-6 bg-gold mr-3 rounded-full"></span>
                                Captaincy Era
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                As captain, Rohit won 49 out of 62 matches, making him the most successful T20I captain by win percentage. His leadership in the 2024 World Cup—aggressive in the powerplay and calm under pressure— cemented his legacy.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Live Stats Integration */}
                <div className="mb-12">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold text-navy">Live Statistics</h2>
                    </div>
                    <StatsDisplay format="t20i" />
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
