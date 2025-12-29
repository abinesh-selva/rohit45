"use client";

export default function GalleryPage() {
    const sections = ["International", "IPL", "World Cups", "Wallpapers"];

    return (
        <div className="bg-white min-h-screen pb-20">
            <div className="bg-navy py-16 text-center text-white">
                <h1 className="text-4xl font-bold tracking-tight">Rohit Sharma Photo Gallery</h1>
                <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                    This gallery showcases high-quality images of Rohit Sharma from international matches, IPL seasons, and major ICC tournaments. Photos are organized by format and tournament so fans can quickly find wallpapers, action shots and moments from iconic innings.
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
                <div className="space-y-12">
                    {sections.map((section) => (
                        <div key={section} className="bg-white rounded-xl shadow-lg p-8">
                            <h3 className="text-2xl font-bold text-navy mb-6 border-b border-gray-100 pb-4">{section}</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {/* Placeholders representing where images would go */}
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
                                        <span className="font-mono text-sm">Image Placeholder {i}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
