"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowRight,
    // Github,
    // Instagram,
    // Linkedin,
    Send,
    // Twitter,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const productLinks = [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
];

const companyLinks = [
    { label: "About", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Resources", href: "#" },
    { label: "Contact", href: "#" },
];

const legalLinks = [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
];

const socialLinks = [
    { label: "Instagram", href: "#", icon: ArrowRight },
    { label: "Twitter", href: "#", icon: ArrowRight },
    { label: "LinkedIn", href: "#", icon: ArrowRight },
    { label: "GitHub", href: "#", icon: ArrowRight },
];

function Footer() {
    return (
        <footer className="relative w-full bg-black overflow-hidden">
            {/* ambient glow */}
            <div className="pointer-events-none absolute inset-0 [background:radial-gradient(125%_125%_at_50%_100%,#000_35%,#1a0f2e_100%)]" />

            {/* gradient top edge */}
            <div className="relative z-10 mx-auto max-w-6xl px-5">
                <div className="h-px w-full bg-gradient-to-r from-transparent via-[#833AB4]/60 to-transparent" />
            </div>

            <div className="relative z-10 mx-auto max-w-6xl px-5">
                {/* CTA band */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="py-16 md:py-20"
                >
                    <div className="relative overflow-hidden rounded-3xl border border-neutral-800/80 bg-neutral-950/60 p-8 md:p-12 backdrop-blur-sm">
                        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#833AB4]/20 blur-3xl" />
                        <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-[#E1306C]/15 blur-3xl" />

                        <div className="relative flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
                            <div className="max-w-xl">
                                <span className="mb-3 inline-block text-sm font-medium tracking-wide bg-gradient-to-r from-[#833AB4] to-[#FD1D1D] bg-clip-text text-transparent">
                                    Get started today
                                </span>
                                <h2 className="text-2xl font-bold bg-gradient-to-b from-slate-50 to-neutral-500 bg-clip-text text-transparent md:text-4xl">
                                    Ready to close deals on autopilot?
                                </h2>
                                <p className="mt-3 text-sm text-neutral-400 md:text-base">
                                    Join creators who let Glide handle DMs, comments,
                                    and conversions while they focus on content.
                                </p>
                            </div>

                            <Link
                                href="/dashboard"
                                className="group relative inline-flex h-12 shrink-0 overflow-hidden rounded-full p-[2px] focus:outline-none focus:ring-2 focus:ring-[#833AB4]/50 focus:ring-offset-2 focus:ring-offset-black"
                            >
                                <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#833AB4_0%,#E1306C_50%,#FCAF45_100%)]" />
                                <span className="inline-flex h-full items-center gap-2 rounded-full bg-black px-6 py-2 text-sm font-semibold text-white backdrop-blur-3xl transition-colors group-hover:bg-neutral-950">
                                    Start for free
                                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                                </span>
                            </Link>
                        </div>
                    </div>
                </motion.div>

                {/* main grid */}
                <div className="grid gap-12 border-t border-neutral-800/60 py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
                    {/* brand column */}
                    <div className="lg:col-span-4">
                        <Link href="/" className="inline-block">
                            <h2 className="bg-gradient-to-b from-slate-50 to-neutral-600 bg-clip-text text-2xl font-bold text-transparent md:text-3xl">
                                Glide
                            </h2>
                        </Link>
                        <p className="mt-4 max-w-xs text-sm leading-relaxed text-neutral-400">
                            Your AI sales agent for Instagram. Automate DMs,
                            engage comments, and convert followers — around the
                            clock.
                        </p>

                        <div className="mt-6 flex gap-3">
                            {socialLinks.map(({ label, href, icon: Icon }) => (
                                <Link
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    className="group flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-950/80 text-neutral-400 transition-all hover:border-[#833AB4]/40 hover:text-white"
                                >
                                    <Icon className="h-4 w-4 transition-transform group-hover:scale-110" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* links */}
                    <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
                        <div>
                            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-300">
                                Product
                            </h3>
                            <ul className="space-y-3">
                                {productLinks.map(({ label, href }) => (
                                    <li key={label}>
                                        <Link
                                            href={href}
                                            className="text-sm text-neutral-500 transition-colors hover:text-white"
                                        >
                                            {label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-300">
                                Company
                            </h3>
                            <ul className="space-y-3">
                                {companyLinks.map(({ label, href }) => (
                                    <li key={label}>
                                        <Link
                                            href={href}
                                            className="text-sm text-neutral-500 transition-colors hover:text-white"
                                        >
                                            {label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="col-span-2 sm:col-span-1">
                            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-300">
                                Legal
                            </h3>
                            <ul className="space-y-3">
                                {legalLinks.map(({ label, href }) => (
                                    <li key={label}>
                                        <Link
                                            href={href}
                                            className="text-sm text-neutral-500 transition-colors hover:text-white"
                                        >
                                            {label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* newsletter */}
                    <div className="lg:col-span-3">
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-300">
                            Stay in the loop
                        </h3>
                        <p className="mb-4 text-sm text-neutral-500">
                            Product updates, growth tips, and Instagram automation
                            insights — no spam.
                        </p>
                        <form
                            className="relative"
                            onSubmit={(e) => e.preventDefault()}
                        >
                            <Input
                                type="email"
                                placeholder="you@example.com"
                                className="h-11 rounded-xl border-neutral-800 bg-neutral-950/80 pr-12 text-neutral-200 placeholder:text-neutral-600 focus-visible:ring-[#833AB4]/40"
                            />
                            <Button
                                type="submit"
                                size="icon"
                                className="absolute right-1 top-1 h-9 w-9 rounded-lg bg-gradient-to-br from-[#833AB4] to-[#E1306C] text-white hover:opacity-90"
                            >
                                <Send className="h-4 w-4" />
                                <span className="sr-only">Subscribe</span>
                            </Button>
                        </form>
                    </div>
                </div>

                {/* bottom bar */}
                <div className="flex flex-col items-center justify-between gap-4 border-t border-neutral-800/60 py-8 text-center md:flex-row md:text-left">
                    <p className="text-sm text-neutral-600">
                        © {new Date().getFullYear()} Glide. All rights reserved.
                    </p>
                    <p className="text-sm text-neutral-600">
                        Built for creators who sell on{" "}
                        <span className="bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#FCAF45] bg-clip-text font-medium text-transparent">
                            Instagram
                        </span>
                    </p>
                </div>
            </div>
        </footer>
    );
}

export { Footer };
