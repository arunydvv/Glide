"use client";

import { useState } from "react";
import { Plus, MessageCircleQuestion } from "lucide-react";

const faqs = [
    {
        question: "How does Glide actually work?",
        answer:
            "Glide connects to your Instagram account and watches incoming DMs and comments in real time. The moment someone sends a keyword you've set up, Glide replies instantly — either with a message you wrote or an AI-generated response trained on your voice. Same logic applies to comments on your posts. You decide exactly what gets automated and what doesn't.",
    },
    {
        question: "Do I need any coding skills?",
        answer:
            "None at all. Glide is built for creators and founders, not developers. Set up takes minutes — pick your keywords, write your responses, and you're live. Everything else runs in the background.",
    },
    {
        question: "Can I use AI-generated responses?",
        answer:
            "Yes. Glide includes AI-powered message generation that learns from your brand voice and past conversations. You can lean fully on AI, stick to fixed default messages, or mix both — how much automation you use is entirely up to you.",
    },
    {
        question: "What if I want to jump in and reply manually?",
        answer:
            "You're never locked out. Automation runs quietly in the background, but you can step in and reply yourself at any point, override an AI response, or pause automation for a specific conversation.",
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="relative w-full bg-black py-24 px-5 overflow-hidden">
            {/* ambient glow */}
            <div className="pointer-events-none absolute inset-0 [background:radial-gradient(125%_125%_at_50%_0%,#000_35%,#1a0f2e_100%)]" />

            <div className="relative z-10 max-w-3xl mx-auto">
                {/* Header */}
                <div className="mb-14">
                    <span className="inline-block text-sm font-medium tracking-wide bg-gradient-to-r from-[#833AB4] to-[#FD1D1D] bg-clip-text text-transparent mb-3">
                        Questions
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-b from-slate-50 to-neutral-500 bg-clip-text text-transparent mb-4">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-neutral-400 text-base md:text-lg">
                        Everything you need to know before you get started.
                    </p>
                </div>

                {/* Accordion */}
                <div className="flex flex-col divide-y divide-neutral-800 border-t border-b border-neutral-800">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div key={faq.question}>
                                <button
                                    onClick={() => toggle(index)}
                                    className="w-full flex items-center justify-between gap-6 py-6 text-left group"
                                    aria-expanded={isOpen}
                                >
                                    <span
                                        className={`text-base md:text-lg font-medium transition-colors ${isOpen ? "text-white" : "text-neutral-300 group-hover:text-white"
                                            }`}
                                    >
                                        {faq.question}
                                    </span>
                                    <span
                                        className={`flex-shrink-0 h-8 w-8 rounded-full border border-neutral-700 flex items-center justify-center transition-all duration-300 ${isOpen
                                                ? "rotate-45 bg-gradient-to-br from-[#833AB4] to-[#E1306C] border-transparent"
                                                : "group-hover:border-neutral-500"
                                            }`}
                                    >
                                        <Plus className="h-4 w-4 text-white" strokeWidth={2} />
                                    </span>
                                </button>

                                <div
                                    className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                                        }`}
                                >
                                    <div className="overflow-hidden">
                                        <p className="text-neutral-400 text-sm md:text-base leading-relaxed pb-6 pr-10">
                                            {faq.answer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Need more help */}
                <div className="mt-16 rounded-2xl border border-neutral-800 bg-neutral-950/60 p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                    <div className="flex items-start gap-4">
                        <div className="h-11 w-11 flex-shrink-0 rounded-xl bg-gradient-to-br from-[#405DE6] to-[#833AB4] flex items-center justify-center">
                            <MessageCircleQuestion className="h-5 w-5 text-white" strokeWidth={2} />
                        </div>
                        <div>
                            <h3 className="text-white font-semibold text-lg mb-1">
                                Still have questions?
                            </h3>
                            <p className="text-neutral-400 text-sm">
                                Reach out to our support team, we typically reply within a few hours.
                            </p>
                        </div>
                    </div>
                    <button className="flex-shrink-0 px-6 py-2.5 rounded-full bg-white text-black text-sm font-medium transition-transform hover:scale-105">
                        Contact us
                    </button>
                </div>
            </div>
        </section>
    );
}