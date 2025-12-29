"use client";


import { useState } from 'react';
import matchesData from "@/data/matches.json";
import profileData from "@/data/profile-info.json";
import { Calendar, MapPin, Trophy } from "lucide-react";

export default function MatchesPage() {
    const [filter, setFilter] = useState('All');
    const categories = ['All', 'Test', 'ODI', 'T20I', 'IPL'];

    const filteredMatches = filter === 'All'
        ? matchesData
        : matchesData.filter(m => m.format === filter);

    const recentMatches = [
        { match: "India vs South Africa", date: "06-Dec-2025", ground: "Visakhapatnam", format: "ODI # 4936", score: "75" },
        { match: "India vs South Africa", date: "03-Dec-2025", ground: "Raipur", format: "ODI # 4935", score: "14" },
        { match: "India vs South Africa", date: "30-Nov-2025", ground: "Ranchi", format: "ODI # 4934", score: "57" },
        { match: "India vs Australia", date: "25-Oct-2025", ground: "Sydney", format: "ODI # 4915", score: "121*" },
        { match: "India vs Australia", date: "23-Oct-2025", ground: "Adelaide", format: "ODI # 4913", score: "73" },
        { match: "MI vs PBKS", date: "01-Jun-2025", ground: "Ahmedabad", format: "T20", score: "8" },
    ];

    return (
        <div className="bg-white min-h-screen pb-20">
            <div className="bg-navy py-12 text-center text-white">
                <h1 className="text-4xl font-bold tracking-tight">Matches</h1>
                <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                    Complete match log and career timeline.
                </p>
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">

                {/* Debut/Last Matches Section */}
                <div className="bg-black/90 rounded-t-xl overflow-hidden mb-8 shadow-2xl">
                    <div className="px-6 py-3 border-b border-gray-700 bg-gray-900">
                        <h3 className="text-white font-bold text-sm uppercase tracking-wide">Debut/Last Matches - Player</h3>
                    </div>
                    <div className="p-0">
                        {Object.entries(profileData.careerSpan).map(([format, data]) => (
                            <div key={format} className="border-b border-gray-800 last:border-0 group">
                                <div className="bg-gray-800/50 px-6 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider flex justify-between items-center group-hover:bg-gray-800 transition-colors">
                                    <span>{format === 'fc' ? 'First Class' : format === 'listA' ? 'List A' : `${format.toUpperCase()} Matches`}</span>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 px-6 py-4 bg-black/40 text-sm">
                                    <div className="md:col-span-2 text-gray-500 font-medium">Debut</div>
                                    <div className="md:col-span-10 text-gray-300 font-medium">{data.debut}</div>

                                    <div className="md:col-span-2 text-gray-500 font-medium">Last</div>
                                    <div className="md:col-span-10 text-gray-300 font-medium">{data.last}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent Matches Section */}
                <div className="bg-black/90 rounded-t-xl overflow-hidden mb-12 shadow-2xl">
                    <div className="px-6 py-3 border-b border-gray-700 bg-gray-900">
                        <h3 className="text-white font-bold text-sm uppercase tracking-wide">Recent Matches - Player</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-gray-300">
                            <thead className="text-xs text-gray-500 uppercase bg-black/40 border-b border-gray-800">
                                <tr>
                                    <th className="px-6 py-3">Match</th>
                                    <th className="px-6 py-3">Bat</th>
                                    <th className="px-6 py-3">Date</th>
                                    <th className="px-6 py-3">Ground</th>
                                    <th className="px-6 py-3">Format</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800">
                                {recentMatches.map((match, index) => (
                                    <tr key={index} className="bg-black/20 hover:bg-gray-800/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-white">{match.match}</td>
                                        <td className="px-6 py-4 font-bold text-white font-mono">{match.score}</td>
                                        <td className="px-6 py-4 text-gray-400">{match.date}</td>
                                        <td className="px-6 py-4 text-gray-400">{match.ground}</td>
                                        <td className="px-6 py-4 text-gray-400">{match.format}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Significant Matches (Existing Filterable List) */}
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-navy">Match Highlights</h2>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-2 mb-8">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${filter === cat
                                ? 'bg-navy text-white shadow-md'
                                : 'text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100">
                    {filteredMatches.length === 0 ? (
                        <div className="p-12 text-center text-gray-500">No matches found for this filter.</div>
                    ) : (
                        filteredMatches.map((match, index) => (
                            <div key={match.id} className={`p-6 border-b border-gray-100 hover:bg-gray-50 transition-colors ${index === filteredMatches.length - 1 ? 'border-b-0' : ''}`}>
                                <div className="flex flex-col md:flex-row justify-between md:items-start gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wider ${match.format === 'Test' ? 'bg-red-100 text-red-800' :
                                                (match.format === 'ODI' ? 'bg-blue-100 text-blue-800' :
                                                    (match.format === 'IPL' ? 'bg-orange-100 text-orange-800' : 'bg-purple-100 text-purple-800'))
                                                }`}>
                                                {match.format}
                                            </span>
                                            <div className="flex items-center text-gray-500 text-sm font-mono">
                                                <Calendar className="w-3 h-3 mr-1" />
                                                {new Date(match.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                                            </div>
                                        </div>
                                        <h3 className="text-xl font-bold text-navy mb-1">{match.match}</h3>
                                        <div className="flex items-center text-gray-600 text-sm mb-3">
                                            <MapPin className="w-3 h-3 mr-1" />
                                            {match.venue}
                                        </div>
                                        <div className="text-sm bg-gray-50 inline-block px-3 py-1 rounded border border-gray-200 font-mono text-gray-700 mb-2">
                                            {match.score}
                                        </div>
                                        <p className="text-gray-700 font-medium text-sm mt-1">Result: <span className={match.result.includes('won') ? 'text-green-600' : 'text-gray-600'}>{match.result}</span></p>
                                    </div>

                                    <div className="md:text-right flex-shrink-0 mt-2 md:mt-0">
                                        <div className="bg-off-white p-4 rounded-lg border border-gray-100 inline-block w-full md:w-auto min-w-[200px]">
                                            <span className="block text-gray-500 text-xs mb-1 uppercase tracking-wide">Performance</span>
                                            <span className="block text-xl font-bold text-navy font-mono mb-2">{match.rohitPerformance}</span>
                                            {match.highlight && (
                                                <div className="flex items-center md:justify-end text-gold text-xs font-bold border-t border-gray-200 pt-2 mt-2">
                                                    <Trophy className="w-3 h-3 mr-1" />
                                                    {match.highlight}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
                <div className="text-center mt-8 text-gray-400 text-sm">
                    Showing {filteredMatches.length} matches
                </div>
            </div>
        </div>
    );
}
