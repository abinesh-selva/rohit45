import newsData from "@/data/news.json";
import Link from "next/link";
import { ArrowLeft, Calendar, Tag } from "lucide-react";
import { notFound } from "next/navigation";
import Image from "next/image";

// Helper to find article
async function getNewsItem(id: string) {
    const newsId = parseInt(id);
    const article = newsData.find((item) => item.id === newsId);
    return article;
}

export async function generateStaticParams() {
    return newsData.map((item) => ({
        id: item.id.toString(),
    }));
}

export default async function NewsArticlePage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const article = await getNewsItem(id);

    if (!article) {
        notFound();
    }

    return (
        <div className="bg-white min-h-screen pb-20">
            <div className="bg-navy py-12 text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Link href="/news" className="inline-flex items-center text-gray-400 hover:text-white mb-6 transition-colors">
                        <ArrowLeft className="h-4 w-4 mr-2" /> Back to News
                    </Link>
                    <div className="flex items-center space-x-4 mb-4 text-sm font-medium">
                        <span className="bg-india-blue/20 text-india-blue px-3 py-1 rounded-full flex items-center">
                            <Tag className="h-3 w-3 mr-2" /> {article.category}
                        </span>
                        <span className="text-gray-400 flex items-center">
                            <Calendar className="h-3 w-3 mr-2" /> {article.date}
                        </span>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight">
                        {article.title}
                    </h1>
                </div>
            </div>

            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
                <div className="bg-white rounded-xl shadow-xl overflow-hidden">
                    {/* Image placeholder - in real app would be next/image */}
                    <div className="relative h-64 md:h-96 w-full bg-gray-200">
                        {/* Fallback if image load fails or is a placeholder */}
                        <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                            <span className="text-lg font-mono">Article Image</span>
                        </div>
                        {/* Once we generate the images, we can enable this: 
                 <Image src={article.image} alt={article.title} fill className="object-cover" />
                 */}
                        <div className="absolute top-0 left-0 w-full h-full">
                            <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
                        </div>
                    </div>

                    <div className="p-8 md:p-12">
                        <div className="prose prose-lg max-w-none text-gray-700">
                            <p className="lead text-xl text-gray-500 mb-8 border-l-4 border-gold pl-4 italic">
                                {article.summary}
                            </p>
                            {/* Simulating paragraphs if the content was longer/HTML */}
                            <p className="mb-6 whitespace-pre-line leading-relaxed">
                                {article.content}
                            </p>
                            {/* Dummy filler text to make it look like a repetitive "blog" as requested */}
                            <p className="mb-6">
                                Rohit Sharma continues to demonstrate why he is regarded as one of the finest white-ball cricketers of all time. His ability to adapt to different conditions and formats sets him apart. From the early days of his career in Mumbai to leading the national side, the journey has been nothing short of inspirational.
                            </p>
                            <p>
                                Fans around the world are eagerly waiting to see what the Hitman does next. Whether it's the IPL or upcoming ICC tournaments, one thing is certain: when Rohit Sharma bats, the world watches.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
