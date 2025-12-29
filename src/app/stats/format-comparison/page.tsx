import statsData from "@/data/stats.json";

export default function FormatComparisonPage() {
    const styles = [
        { format: "Tests", role: "Top-order opener", strength: "Strong against spin, patient shot selection, big home scores", risk: "More cautious; focuses on long innings", color: "bg-navy" },
        { format: "ODIs", role: "Aggressive opener", strength: "Converts starts into big hundreds, three double tons, World Cup dominance", risk: "Takes time early, then accelerates hard", color: "bg-india-blue" },
        { format: "T20Is", role: "Powerplay aggressor", strength: "Fast starts, six-hitting, 5 T20I tons", risk: "Higher risk, intent from ball one", color: "bg-sky-500" },
    ];

    return (
        <div className="bg-white min-h-screen pb-20">
            <div className="bg-navy py-16 text-center text-white">
                <h1 className="text-4xl font-bold tracking-tight">Rohit Sharma Across Formats</h1>
                <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                    Rohit’s game scales differently across formats: he is a high-averaging accumulator in ODIs, a strong but slightly slower-scoring Test opener, and a high-strike-rate aggressor in T20Is. His ability to switch between long innings and explosive bursts is a key reason he has remained relevant across three formats for nearly two decades.
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
                <div className="bg-white rounded-xl shadow-xl overflow-hidden p-8">
                    <h2 className="text-2xl font-bold text-navy mb-6">Style & Role by Format</h2>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Format</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Batting Role</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Strengths</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Risk Profile</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {styles.map((item) => (
                                    <tr key={item.format} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 py-1 rounded text-white text-xs font-bold ${item.color}`}>{item.format}</span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-900 font-medium">{item.role}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{item.strength}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{item.risk}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
