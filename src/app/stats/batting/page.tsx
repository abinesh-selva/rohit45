"use client";

import { useState } from 'react';
import profileData from "@/data/profile-info.json";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function BattingStatsPage() {
    const [activeTab, setActiveTab] = useState<'batting' | 'bowling'>('batting');

    const battingStats = [...profileData.latestStats.batting, ...profileData.extendedStats.batting];
    const bowlingStats = profileData.latestStats.bowling;

    return (
        <div className="bg-white min-h-screen pb-20">
            <div className="bg-navy py-16 text-center text-white">
                <h1 className="text-4xl font-bold tracking-tight">Batting & Bowling Stats</h1>
                <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                    Detailed career statistics across all formats.
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
                <div className="bg-white rounded-xl shadow-xl overflow-hidden p-8">

                    {/* Tabs */}
                    <div className="flex space-x-4 border-b border-gray-200 mb-6">
                        <button
                            onClick={() => setActiveTab('batting')}
                            className={`pb-4 px-2 font-bold text-sm uppercase tracking-wide transition-colors ${activeTab === 'batting'
                                ? 'border-b-2 border-india-blue text-india-blue'
                                : 'text-gray-500 hover:text-navy'
                                }`}
                        >
                            Batting & Fielding
                        </button>
                        <button
                            onClick={() => setActiveTab('bowling')}
                            className={`pb-4 px-2 font-bold text-sm uppercase tracking-wide transition-colors ${activeTab === 'bowling'
                                ? 'border-b-2 border-india-blue text-india-blue'
                                : 'text-gray-500 hover:text-navy'
                                }`}
                        >
                            Bowling
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        {activeTab === 'batting' ? (
                            <table className="min-w-full divide-y divide-gray-200 text-sm">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-4 py-3 text-left font-bold text-gray-700">Format</th>
                                        <th className="px-4 py-3 text-left font-bold text-gray-700">Mat</th>
                                        <th className="px-4 py-3 text-left font-bold text-gray-700">Inns</th>
                                        <th className="px-4 py-3 text-left font-bold text-gray-700">Runs</th>
                                        <th className="px-4 py-3 text-left font-bold text-gray-700">HS</th>
                                        <th className="px-4 py-3 text-left font-bold text-gray-700">Ave</th>
                                        <th className="px-4 py-3 text-left font-bold text-gray-700">SR</th>
                                        <th className="px-4 py-3 text-left font-bold text-gray-700">100s</th>
                                        <th className="px-4 py-3 text-left font-bold text-gray-700">50s</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {battingStats.map((stat) => (
                                        <tr key={stat.format} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-4 py-3 font-bold text-navy">{stat.format}</td>
                                            <td className="px-4 py-3 text-gray-600">{stat.matches}</td>
                                            <td className="px-4 py-3 text-gray-600">{stat.innings}</td>
                                            <td className="px-4 py-3 font-bold text-gray-900">{stat.runs}</td>
                                            <td className="px-4 py-3 text-gray-600">{stat.hs}</td>
                                            <td className="px-4 py-3 font-bold text-gray-900">{stat.avg}</td>
                                            <td className="px-4 py-3 text-gray-600">{stat.sr}</td>
                                            <td className="px-4 py-3 text-gray-900 font-bold bg-gray-50">{stat["100s"]}</td>
                                            <td className="px-4 py-3 text-gray-600 bg-gray-50">{stat["50s"]}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <table className="min-w-full divide-y divide-gray-200 text-sm">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-4 py-3 text-left font-bold text-gray-700">Format</th>
                                        <th className="px-4 py-3 text-left font-bold text-gray-700">Mat</th>
                                        <th className="px-4 py-3 text-left font-bold text-gray-700">Inns</th>
                                        <th className="px-4 py-3 text-left font-bold text-gray-700">Wkts</th>
                                        <th className="px-4 py-3 text-left font-bold text-gray-700">BBI</th>
                                        <th className="px-4 py-3 text-left font-bold text-gray-700">Ave</th>
                                        <th className="px-4 py-3 text-left font-bold text-gray-700">Econ</th>
                                        <th className="px-4 py-3 text-left font-bold text-gray-700">SR</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {bowlingStats.map((stat) => (
                                        <tr key={stat.format} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-4 py-3 font-bold text-navy">{stat.format}</td>
                                            <td className="px-4 py-3 text-gray-600">{stat.matches}</td>
                                            <td className="px-4 py-3 text-gray-600">{stat.innings}</td>
                                            <td className="px-4 py-3 font-bold text-gray-900">{stat.wickets}</td>
                                            <td className="px-4 py-3 text-gray-600">{stat.best}</td>
                                            <td className="px-4 py-3 text-gray-600">{stat.avg}</td>
                                            <td className="px-4 py-3 font-bold text-gray-900">{stat.econ}</td>
                                            <td className="px-4 py-3 text-gray-600">-</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
