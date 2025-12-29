"use client";

import { useEffect, useState } from 'react';
import { RohitSharmaStats, PlayerFormatStats } from '@/types/cricket';
import { RefreshCw, AlertCircle } from 'lucide-react';

export default function StatsDisplay({ format }: { format?: 'test' | 'odi' | 't20i' | 'ipl' }) {
    const [stats, setStats] = useState<RohitSharmaStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        async function fetchStats() {
            try {
                const res = await fetch('/api/stats/rohit');
                if (!res.ok) throw new Error('Failed to fetch');
                const data = await res.json();
                setStats(data);
            } catch (err) {
                console.error(err);
                setError(true);
            } finally {
                setLoading(false);
            }
        }

        fetchStats();
    }, []);

    const [view, setView] = useState<'batting' | 'bowling'>('batting');

    if (loading) {
        return (
            <div className="flex items-center justify-center p-12 bg-gray-50 rounded-xl animate-pulse">
                <RefreshCw className="h-6 w-6 text-india-blue animate-spin mr-3" />
                <span className="text-gray-500 font-mono">Updating stats...</span>
            </div>
        );
    }

    if (error || !stats) {
        return (
            <div className="flex items-center p-4 bg-red-50 text-red-700 rounded-lg border border-red-100">
                <AlertCircle className="h-5 w-5 mr-2" />
                <span>Unable to load live stats. Please check back later.</span>
            </div>
        );
    }

    return (
        <div>
            {/* View Toggle */}
            <div className="flex justify-end mb-4">
                <div className="bg-gray-100 p-1 rounded-lg inline-flex">
                    <button
                        onClick={() => setView('batting')}
                        className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${view === 'batting' ? 'bg-white text-navy shadow-sm' : 'text-gray-500 hover:text-navy'}`}
                    >
                        Batting
                    </button>
                    <button
                        onClick={() => setView('bowling')}
                        className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${view === 'bowling' ? 'bg-white text-navy shadow-sm' : 'text-gray-500 hover:text-navy'}`}
                    >
                        Bowling
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard format="Test" data={stats.formats.test} view={view} />
                <StatCard format="ODI" data={stats.formats.odi} view={view} />
                <StatCard format="T20I" data={stats.formats.t20i} view={view} />
                <StatCard format="IPL" data={stats.formats.ipl} view={view} />
            </div>
            <div className="mt-4 text-right text-xs text-gray-400 font-mono">
                Last Updated: {new Date(stats.lastUpdated).toLocaleString()} • Source: {stats.source}
            </div>
        </div>
    );
}

function StatCard({ format, data, view }: { format: string; data: PlayerFormatStats; view: 'batting' | 'bowling' }) {
    if (!data) return null;

    if (view === 'bowling') {
        return (
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-bold text-navy uppercase tracking-wider">{format}</h3>
                    <span className="bg-india-blue/10 text-india-blue text-xs font-mono px-2 py-1 rounded">
                        {data.matches} Mats
                    </span>
                </div>

                <div className="space-y-3">
                    <div className="flex justify-between items-end">
                        <span className="text-gray-500 text-sm">Wickets</span>
                        <span className="text-2xl font-bold text-navy font-mono">{data.wickets || 0}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                            <span className="text-gray-400 block text-xs">Best</span>
                            <span className="text-navy font-medium font-mono">{data.bestBowling || '-'}</span>
                        </div>
                        <div className="text-right">
                            <span className="text-gray-400 block text-xs">Economy</span>
                            <span className="text-navy font-medium font-mono">{data.economy || '-'}</span>
                        </div>
                    </div>

                    <div className="pt-3 border-t border-gray-50 flex justify-between text-sm">
                        <div className="flex items-center w-full justify-between">
                            <span className="text-gray-600">Avg: </span>
                            <span className="font-bold text-navy">{data.bowlingAverage || '-'}</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-bold text-navy uppercase tracking-wider">{format}</h3>
                <span className="bg-india-blue/10 text-india-blue text-xs font-mono px-2 py-1 rounded">
                    {data.matches} Mats
                </span>
            </div>

            <div className="space-y-3">
                <div className="flex justify-between items-end">
                    <span className="text-gray-500 text-sm">Runs</span>
                    <span className="text-2xl font-bold text-navy font-mono">{data.runs.toLocaleString()}</span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                        <span className="text-gray-400 block text-xs">Average</span>
                        <span className="text-navy font-medium font-mono">{data.average}</span>
                    </div>
                    <div className="text-right">
                        <span className="text-gray-400 block text-xs">Strike Rate</span>
                        <span className="text-navy font-medium font-mono">{data.strikeRate}</span>
                    </div>
                </div>

                <div className="pt-3 border-t border-gray-50 flex justify-between text-sm">
                    <div className="flex items-center">
                        <span className="w-2 h-2 rounded-full bg-gold mr-2"></span>
                        <span className="text-gray-600">100s: </span>
                        <span className="ml-1 font-bold text-navy">{data.centuries}</span>
                    </div>
                    <div className="flex items-center">
                        <span className="w-2 h-2 rounded-full bg-gray-300 mr-2"></span>
                        <span className="text-gray-600">50s: </span>
                        <span className="ml-1 font-bold text-navy">{data.fifties}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
