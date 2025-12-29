
import profileData from "@/data/profile-info.json";
import Hero from "@/components/Hero";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Home() {
  const { personalInfo, bio, latestStats } = profileData;

  return (
    <div className="flex flex-col min-h-screen bg-off-white">
      <Hero />

      {/* Main Profile Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left Column: Personal Info */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="bg-navy px-6 py-4 border-b border-gray-100">
                <h3 className="text-white font-bold uppercase tracking-wider text-sm">Personal Information</h3>
              </div>
              <div className="p-6 space-y-4 text-sm">
                <div className="grid grid-cols-3 gap-2">
                  <span className="text-gray-500 font-semibold col-span-1">Full Name</span>
                  <span className="text-gray-900 col-span-2 font-medium">{personalInfo.fullName}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <span className="text-gray-500 font-semibold col-span-1">Born</span>
                  <span className="text-gray-900 col-span-2 font-medium">{personalInfo.born}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <span className="text-gray-500 font-semibold col-span-1">Age</span>
                  <span className="text-gray-900 col-span-2 font-medium">{personalInfo.age}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <span className="text-gray-500 font-semibold col-span-1">Nicknames</span>
                  <span className="text-gray-900 col-span-2 font-medium">{personalInfo.nicknames}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <span className="text-gray-500 font-semibold col-span-1">Batting</span>
                  <span className="text-gray-900 col-span-2 font-medium">{personalInfo.battingStyle}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <span className="text-gray-500 font-semibold col-span-1">Bowling</span>
                  <span className="text-gray-900 col-span-2 font-medium">{personalInfo.bowlingStyle}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <span className="text-gray-500 font-semibold col-span-1">Playing Role</span>
                  <span className="text-gray-900 col-span-2 font-medium">{personalInfo.playingRole}</span>
                </div>
                <div className="border-t border-gray-100 pt-3">
                  <span className="text-gray-500 font-semibold block mb-2">Major Teams</span>
                  <p className="text-gray-900 leading-relaxed font-medium">
                    {personalInfo.majorTeams.join(", ")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio & Stats */}
          <div className="lg:col-span-2 space-y-8">

            {/* Bio Section */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8">
              <h2 className="text-2xl font-bold text-navy mb-4">Profile</h2>
              <p className="text-gray-700 leading-relaxed text-md mb-6">
                {bio.summary}
              </p>
              <div className="grid sm:grid-cols-2 gap-6 bg-off-white p-6 rounded-lg border border-gray-200">
                <div>
                  <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Test Debut</h4>
                  <p className="text-sm font-semibold text-navy">{bio.debuts.test}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">ODI Debut</h4>
                  <p className="text-sm font-semibold text-navy">{bio.debuts.odi}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">T20I Debut</h4>
                  <p className="text-sm font-semibold text-navy">{bio.debuts.t20i}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">IPL Debut</h4>
                  <p className="text-sm font-semibold text-navy">{bio.debuts.ipl}</p>
                </div>
              </div>
            </div>

            {/* Debut/Last Matches Section */}
            <div className="bg-navy rounded-xl shadow-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-700">
                <h3 className="text-white font-bold text-md">Debut/Last Matches - Player</h3>
              </div>
              <div className="p-0">
                {Object.entries(profileData.careerSpan).map(([format, data]) => (
                  <div key={format} className="border-b border-gray-700 last:border-0">
                    <div className="bg-gray-800 px-6 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">
                      {format === 'fc' ? 'First Class' : format === 'listA' ? 'List A' : format.toUpperCase()} Matches
                    </div>
                    <div className="px-6 py-4 space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <span className="text-gray-400 text-sm font-medium md:col-span-1">Debut</span>
                        <span className="text-white text-sm md:col-span-3">{data.debut}</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <span className="text-gray-400 text-sm font-medium md:col-span-1">Last</span>
                        <span className="text-white text-sm md:col-span-3">{data.last}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Batting Career Summary */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-navy uppercase tracking-wide">Batting Career Summary</h2>
                <Link href="/stats/batting" className="text-sm font-semibold text-india-blue hover:underline">
                  View Full Stats
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left font-bold text-gray-600">Format</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-500">M</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-500">Inn</th>
                      <th className="px-4 py-3 text-left font-bold text-gray-900">Runs</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-500">HS</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-500">Avg</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-500">SR</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-500">100s</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-500">50s</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {latestStats.batting.map((stat) => (
                      <tr key={stat.format} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 font-bold text-navy">{stat.format}</td>
                        <td className="px-4 py-3 text-gray-600">{stat.matches}</td>
                        <td className="px-4 py-3 text-gray-600">{stat.innings}</td>
                        <td className="px-4 py-3 font-bold text-navy">{stat.runs}</td>
                        <td className="px-4 py-3 text-gray-600">{stat.hs}</td>
                        <td className="px-4 py-3 text-gray-600">{stat.avg}</td>
                        <td className="px-4 py-3 text-gray-600">{stat.sr}</td>
                        <td className="px-4 py-3 text-gray-900 font-bold">{stat["100s"]}</td>
                        <td className="px-4 py-3 text-gray-600">{stat["50s"]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Bowling Career Summary (Brief) */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-navy uppercase tracking-wide">Bowling Career Summary</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left font-bold text-gray-600">Format</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-500">M</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-500">Inn</th>
                      <th className="px-4 py-3 text-left font-bold text-gray-900">Wkts</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-500">BBI</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-500">Avg</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-500">Econ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {latestStats.bowling.map((stat) => (
                      <tr key={stat.format} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 font-bold text-navy">{stat.format}</td>
                        <td className="px-4 py-3 text-gray-600">{stat.matches}</td>
                        <td className="px-4 py-3 text-gray-600">{stat.innings}</td>
                        <td className="px-4 py-3 font-bold text-navy">{stat.wickets}</td>
                        <td className="px-4 py-3 text-gray-600">{stat.best}</td>
                        <td className="px-4 py-3 text-gray-600">{stat.avg}</td>
                        <td className="px-4 py-3 text-gray-600">{stat.econ}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Latest Updates / Call to Action */}
      <section className="py-20 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-india-blue opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Witness the Journey</h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-10 text-lg">
            Follow every milestone, every record, and every match of the Indian Captain.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/gallery" className="px-8 py-3 bg-white text-navy font-bold rounded-full hover:bg-gray-100 transition-colors">
              View Gallery
            </Link>
            <Link href="/news" className="px-8 py-3 border border-white text-white font-bold rounded-full hover:bg-white/10 transition-colors">
              Latest News
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
