import statsData from "@/data/stats.json";
import StatsDisplay from "@/components/StatsDisplay";

export const metadata = {
    title: "ODI Career - Rohit Sharma",
    description: "Detailed statistics and journey of Rohit Sharma in One Day Internationals.",
};

export default function ODICareerPage() {
    const stats = statsData.career.odi;

    return (
        <div className="bg-white min-h-screen pb-20">
            <div className="bg-navy py-16 text-center text-white">
                <h1 className="text-4xl font-bold tracking-tight">One Day International Career</h1>
                <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                    The Hitman's Playground. 3 Double Centuries. 264 Highest Score. Legend.
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">

                {/* Narrative Section */}
                <div className="bg-white rounded-xl shadow-xl p-8 mb-8">
                    <h2 className="text-2xl font-bold text-navy mb-4">The ODI Giant</h2>
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                        Rohit Sharma is arguably one of the greatest ODI openers of all time. His ability to construct an innings—starting cautiously and accelerating to devastating effect—is unmatched. He revolutionized batting at the top of the order with his appetite for big runs, becoming the only player in history to smash three double centuries in the format.
                    </p>

                    <div className="grid md:grid-cols-2 gap-8 mt-8 border-t border-gray-100 pt-8">
                        <div>
                            <h3 className="text-lg font-bold text-navy mb-3 flex items-center">
                                <span className="w-1 h-6 bg-india-blue mr-3 rounded-full"></span>
                                Key Highlights
                            </h3>
                            <ul className="space-y-3 text-gray-600 text-sm leading-relaxed">
                                <li><strong>Debut:</strong> vs Ireland, Belfast (2007).</li>
                                <li><strong>World Record:</strong> Highest individual score of 264 vs Sri Lanka.</li>
                                <li><strong>World Cup 2019:</strong> Record 5 centuries in a single edition.</li>
                                <li><strong>Asia Cup:</strong> Captained India to victory in 2018 (ODI Format).</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-lg font-bold text-navy mb-3 flex items-center">
                                <span className="w-1 h-6 bg-gold mr-3 rounded-full"></span>
                                World Cup Legacy
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                Rohit performance in ODI World Cups is legendary. He was the leading run-scorer in the 2019 edition with 648 runs. In 2023, as captain, he adopted a selfless attacking approach, scoring 597 runs at a strike rate of 125, leading India to the final.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Live Stats Integration */}
                <div className="mb-12">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold text-navy">Live Statistics</h2>
                    </div>
                    <StatsDisplay format="odi" />
                    <p className="text-sm text-gray-500 mt-2 italic">* Live data pulled from official cricket databases.</p>
                </div>

                {/* Detailed Breakdown (Legacy/Deep Dive) */}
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
