
import statsData from "@/data/stats.json";

export default function RecordsPage() {
    return (
        <div className="bg-white min-h-screen pb-20">
            <div className="bg-navy py-16 text-center text-white">
                <h1 className="text-4xl font-bold tracking-tight">Records & Achievements</h1>
                <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                    A collection of milestones that have rewritten the history books.
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">

                {/* ODI Records */}
                <div className="mb-8">
                    <div className="flex items-center mb-4">
                        <span className="w-1 h-8 bg-india-blue mr-3 rounded-full"></span>
                        <h2 className="text-2xl font-bold text-navy">One-Day Internationals</h2>
                    </div>
                    <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
                        <ul className="divide-y divide-gray-100">
                            <li className="p-6 hover:bg-gray-50 transition-colors">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <span className="block font-bold text-navy text-lg">Highest Individual Score</span>
                                        <span className="text-gray-600 text-sm">264 vs Sri Lanka, Kolkata (2014) - World Record.</span>
                                    </div>
                                    <span className="text-2xl font-bold text-gray-200">01</span>
                                </div>
                            </li>
                            <li className="p-6 hover:bg-gray-50 transition-colors">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <span className="block font-bold text-navy text-lg">Most Double Centuries</span>
                                        <span className="text-gray-600 text-sm">Three (209, 264, 208*) - The only player to score more than one.</span>
                                    </div>
                                    <span className="text-2xl font-bold text-gray-200">02</span>
                                </div>
                            </li>
                            <li className="p-6 hover:bg-gray-50 transition-colors">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <span className="block font-bold text-navy text-lg">Most Centuries in a Single World Cup</span>
                                        <span className="text-gray-600 text-sm">5 Centuries in 2019 World Cup (vs SA, PAK, ENG, BAN, SL).</span>
                                    </div>
                                    <span className="text-2xl font-bold text-gray-200">03</span>
                                </div>
                            </li>
                            <li className="p-6 hover:bg-gray-50 transition-colors">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <span className="block font-bold text-navy text-lg">Most Sixes in ODI History (India)</span>
                                        <span className="text-gray-600 text-sm">Surpassed MS Dhoni and Sachin Tendulkar.</span>
                                    </div>
                                    <span className="text-2xl font-bold text-gray-200">04</span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* T20I Records */}
                <div className="mb-8">
                    <div className="flex items-center mb-4">
                        <span className="w-1 h-8 bg-blue-500 mr-3 rounded-full"></span>
                        <h2 className="text-2xl font-bold text-navy">T20 Internationals</h2>
                    </div>
                    <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
                        <ul className="divide-y divide-gray-100">
                            <li className="p-6 hover:bg-gray-50 transition-colors">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <span className="block font-bold text-navy text-lg">Most Centuries</span>
                                        <span className="text-gray-600 text-sm">5 Centuries - The most by any player in men's T20Is.</span>
                                    </div>
                                    <span className="text-2xl font-bold text-gray-200">01</span>
                                </div>
                            </li>
                            <li className="p-6 hover:bg-gray-50 transition-colors">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <span className="block font-bold text-navy text-lg">Most Matches Played</span>
                                        <span className="text-gray-600 text-sm">159 Matches - Featured in every T20 World Cup from 2007 to 2024.</span>
                                    </div>
                                    <span className="text-2xl font-bold text-gray-200">02</span>
                                </div>
                            </li>
                            <li className="p-6 hover:bg-gray-50 transition-colors">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <span className="block font-bold text-navy text-lg">Fastest Century (Joint)</span>
                                        <span className="text-gray-600 text-sm">35 Balls vs Sri Lanka, Indore (2017).</span>
                                    </div>
                                    <span className="text-2xl font-bold text-gray-200">03</span>
                                </div>
                            </li>
                            <li className="p-6 hover:bg-gray-50 transition-colors">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <span className="block font-bold text-navy text-lg">World Cup Winning Captain</span>
                                        <span className="text-gray-600 text-sm">Led India to the T20 World Cup title in 2024 (unbeaten campaign).</span>
                                    </div>
                                    <span className="text-2xl font-bold text-gray-200">04</span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Test Records */}
                <div className="mb-8">
                    <div className="flex items-center mb-4">
                        <span className="w-1 h-8 bg-red-800 mr-3 rounded-full"></span>
                        <h2 className="text-2xl font-bold text-navy">Test Matches</h2>
                    </div>
                    <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
                        <ul className="divide-y divide-gray-100">
                            <li className="p-6 hover:bg-gray-50 transition-colors">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <span className="block font-bold text-navy text-lg">Twin Centuries on Opening Debut</span>
                                        <span className="text-gray-600 text-sm">Scored 176 and 127 in his first match as a Test opener vs South Africa (2019).</span>
                                    </div>
                                    <span className="text-2xl font-bold text-gray-200">01</span>
                                </div>
                            </li>
                            <li className="p-6 hover:bg-gray-50 transition-colors">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <span className="block font-bold text-navy text-lg">Most Sixes in a Test Series</span>
                                        <span className="text-gray-600 text-sm">19 Sixes vs South Africa (2019).</span>
                                    </div>
                                    <span className="text-2xl font-bold text-gray-200">02</span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

            </div>
        </div>
    );
}
