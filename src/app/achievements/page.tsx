import statsData from "@/data/stats.json";

export default function AchievementsPage() {
    return (
        <div className="bg-white min-h-screen pb-20">
            <div className="bg-navy py-16 text-center text-white">
                <h1 className="text-4xl font-bold tracking-tight">Rohit Sharma Achievements</h1>
                <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                    Rohit Sharma’s career combines individual records with a heavy trophy cabinet as a captain and senior player. He has won ICC trophies, IPL titles and multiple Player of the Tournament/Series awards while setting big batting records.
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white rounded-xl shadow-lg p-8">
                        <h3 className="text-2xl font-bold text-navy mb-6 border-b border-gray-100 pb-4">Awards & Honors</h3>
                        <ul className="space-y-4 text-gray-700">
                            <li className="flex items-start">
                                <span className="text-gold font-bold mr-3">•</span>
                                <span>ICC Men’s ODI Cricketer of the Year 2019.</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-gold font-bold mr-3">•</span>
                                <span>Golden Bat winner at the 2019 Cricket World Cup (leading run-scorer).</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-gold font-bold mr-3">•</span>
                                <span>Multiple Player of the Series awards across bilateral ODI and T20I series.</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-gold font-bold mr-3">•</span>
                                <span>Major Dhyan Chand Khel Ratna Award (2020)</span>
                            </li>
                        </ul>
                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-8">
                        <h3 className="text-2xl font-bold text-navy mb-6 border-b border-gray-100 pb-4">ICC Trophies (as Captain)</h3>
                        <ul className="space-y-4 text-gray-700">
                            <li className="flex items-start">
                                <span className="text-india-blue font-bold mr-3">🏆</span>
                                <span>T20 World Cup champion (2024).</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-india-blue font-bold mr-3">🏆</span>
                                <span>Champions Trophy champion (2025).</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-india-blue font-bold mr-3">🏆</span>
                                <span>Asia Cup winner as captain (2018, 2023).</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-india-blue font-bold mr-3">🏆</span>
                                <span>Nidahas Trophy winner (2018).</span>
                            </li>
                        </ul>
                    </div>

                    <div className="col-span-1 md:col-span-2 bg-white rounded-xl shadow-lg p-8">
                        <h3 className="text-2xl font-bold text-navy mb-6 border-b border-gray-100 pb-4">World Cup Highlights</h3>
                        <p className="text-gray-700 mb-4">
                            Five centuries in the 2019 ODI World Cup, a record for a single edition.
                        </p>
                        <p className="text-gray-700">
                            Key top-order contributor in multiple ICC events across formats for over a decade.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
