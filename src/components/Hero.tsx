import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BarChart2 } from "lucide-react";

export default function Hero() {
    return (
        <div className="relative h-[calc(100vh-64px)] w-full overflow-hidden bg-navy">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/hero-bg.png"
                    alt="Cricket Stadium Atmosphere"
                    fill
                    className="object-cover opacity-40"
                    priority
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/20 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 flex h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 items-center">
                <div className="max-w-3xl space-y-8 animate-fade-in">
                    <div>
                        <h2 className="text-india-blue text-lg font-bold tracking-widest uppercase mb-2">
                            The Hitman
                        </h2>
                        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight">
                            ROHIT <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                                SHARMA
                            </span>
                        </h1>
                    </div>

                    <div className="flex flex-wrap gap-4 text-gray-300 text-sm md:text-base font-mono">
                        <span className="px-3 py-1 border border-white/20 rounded-full bg-white/5 backdrop-blur-sm">
                            🇮🇳 Indian Cricketer
                        </span>
                        <span className="px-3 py-1 border border-white/20 rounded-full bg-white/5 backdrop-blur-sm">
                            © Captain
                        </span>
                        <span className="px-3 py-1 border border-white/20 rounded-full bg-white/5 backdrop-blur-sm">
                            🏏 Record Breaker
                        </span>
                    </div>

                    <p className="text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed border-l-4 border-gold pl-6">
                        One of the most successful opening batters in modern cricket, known for his elegant stroke play and record-breaking performances across formats.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <Link
                            href="/career"
                            className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-navy bg-white hover:bg-gray-100 rounded-lg transition-all duration-200 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transform hover:-translate-y-1"
                        >
                            Explore Career
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                        <Link
                            href="/stats"
                            className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white border-2 border-white/20 hover:border-white hover:bg-white/10 rounded-lg transition-all duration-200 backdrop-blur-sm"
                        >
                            View Stats
                            <BarChart2 className="ml-2 h-5 w-5" />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
