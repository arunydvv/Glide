"use client";

import { MessageCircle, Heart, Bot, ArrowRight } from "lucide-react";

const features = [
    {
        tag: "Automation",
        icon: MessageCircle,
        title: "DMs that fire the second someone comments",
        description:
            "Someone drops a keyword in your comments, Glide slides into their DMs instantly — no delay, no missed lead, no manual copy-paste.",
        gradient: "from-[#405DE6] to-[#833AB4]",
    },
    {
        tag: "Engagement",
        icon: Heart,
        title: "Comments that work while you don't",
        description:
            "Auto-like and auto-reply to comments as they roll in, so every post keeps compounding engagement long after you've posted it.",
        gradient: "from-[#C13584] to-[#E1306C]",
    },
    {
        tag: "AI-Powered",
        icon: Bot,
        title: "A closer that never sleeps, never quits",
        description:
            "Trained on your voice, your offer, your objections. Glide handles the full conversation — qualifying, convincing, and closing at scale.",
        gradient: "from-[#F56040] to-[#FCAF45]",
    },
];

export default function Features() {
    return (
        <section id="features" className="relative w-full bg-black py-24 px-5 overflow-hidden">
            {/* ambient glow */}
            <div className="pointer-events-none absolute inset-0 [background:radial-gradient(125%_125%_at_50%_0%,#000_35%,#1a0f2e_100%)]" />

            <div className="relative z-10 max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="inline-block text-sm font-medium tracking-wide bg-gradient-to-r from-[#833AB4] to-[#FD1D1D] bg-clip-text text-transparent mb-3">
                        Powerful
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-b from-slate-50 to-neutral-500 bg-clip-text text-transparent mb-4">
                        This is What Glide Does
                    </h2>
                    <p className="text-neutral-400 text-base md:text-lg max-w-xl mx-auto">
                        Three tools quietly running your Instagram sales, so you don't have to.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {features.map(({ tag, icon: Icon, title, description, gradient }) => (
                        <div
                            key={title}
                            className="group relative rounded-2xl border border-neutral-800 bg-neutral-950/60 p-8 transition-colors hover:border-neutral-700"
                        >
                            {/* glow on hover */}
                            <div
                                className={`pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br ${gradient} opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-20`}
                            />

                            <div className="relative z-10">
                                <div
                                    className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} mb-6`}
                                >
                                    <Icon className="h-6 w-6 text-white" strokeWidth={2} />
                                </div>

                                <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                                    {tag}
                                </span>

                                <h3 className="mt-2 mb-3 text-xl md:text-2xl font-semibold text-white leading-snug">
                                    {title}
                                </h3>

                                <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                                    {description}
                                </p>

                                <button className="inline-flex items-center gap-1 text-sm font-medium text-neutral-300 transition-colors hover:text-white">
                                    Learn more
                                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}