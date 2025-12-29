"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
    {
        question: "When was Rohit Sharma born?",
        answer: "Rohit Sharma was born on April 30, 1987, in Nagpur, Maharashtra."
    },
    {
        question: "What is Rohit Sharma's highest ODI score?",
        answer: "His highest score in ODIs is 264, scored against Sri Lanka at Eden Gardens, Kolkata, on November 13, 2014. This remains the world record for the highest individual score in an ODI."
    },
    {
        question: "How many double centuries has Rohit Sharma scored?",
        answer: "Rohit is the only batsman in history to score three double centuries in One Day Internationals (209, 264, and 208*)."
    },
    {
        question: "How many international centuries does he have?",
        answer: "As of early 2025, Rohit Sharma has scored nearly 50 international centuries across all three formats (Test, ODI, and T20I)."
    },
    {
        question: "When did he become the captain of the Indian team?",
        answer: "Rohit become the full-time captain for India in T20Is and ODIs in late 2021 and took over Test captaincy in early 2022. He led India to the 2023 ODI World Cup final and the 2024 T20 World Cup title."
    }
];

export default function FAQPage() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <div className="bg-white min-h-screen pb-20">
            <div className="bg-navy py-16 text-center text-white">
                <h1 className="text-4xl font-bold tracking-tight">Frequently Asked Questions</h1>
                <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                    Common queries about the Indian captain.
                </p>
            </div>

            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
                            <button
                                className="w-full flex justify-between items-center p-6 text-left focus:outline-none hover:bg-gray-50 transition-colors"
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            >
                                <span className="text-lg font-bold text-navy">{faq.question}</span>
                                {openIndex === index ? (
                                    <ChevronUp className="h-5 w-5 text-india-blue" />
                                ) : (
                                    <ChevronDown className="h-5 w-5 text-gray-400" />
                                )}
                            </button>
                            {openIndex === index && (
                                <div className="px-6 pb-6 text-gray-600 border-t border-gray-100 pt-4">
                                    {faq.answer}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
