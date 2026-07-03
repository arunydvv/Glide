// "use client";

// import { Link2, Settings2, Rocket } from "lucide-react";

// const steps = [
//     {
//         number: "01",
//         icon: Link2,
//         title: "Connect your Instagram in seconds",
//         description:
//             "One click OAuth, no passwords shared, no sketchy third-party logins. Glide plugs straight into your account through Meta's official API.",
//         gradient: "from-[#405DE6] to-[#833AB4]",
//     },
//     {
//         number: "02",
//         icon: Settings2,
//         title: "Train your AI, set your triggers",
//         description:
//             "Pick your keywords, write your offer once, and let the AI learn how you talk. Comments and DMs both plug into the same automation.",
//         gradient: "from-[#C13584] to-[#E1306C]",
//     },
//     {
//         number: "03",
//         icon: Rocket,
//         title: "Go live and let it run",
//         description:
//             "From here it's hands-off — Glide replies, qualifies, and closes while you're posting content, sleeping, or doing literally anything else.",
//         gradient: "from-[#F56040] to-[#FCAF45]",
//     },
// ];

// export default function HowItWorks() {
//     return (
//         <section className="relative w-full bg-black py-24 px-5 overflow-hidden">
//             {/* ambient glow */}
//             <div className="pointer-events-none absolute inset-0 [background:radial-gradient(125%_125%_at_50%_0%,#000_35%,#1a0f2e_100%)]" />

//             <div className="relative z-10 max-w-5xl mx-auto">
//                 {/* Header */}
//                 <div className="text-center mb-20">
//                     <span className="inline-block text-sm font-medium tracking-wide bg-gradient-to-r from-[#833AB4] to-[#FD1D1D] bg-clip-text text-transparent mb-3">
//                         Simple
//                     </span>
//                     <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-b from-slate-50 to-neutral-500 bg-clip-text text-transparent mb-4">
//                         How It Works
//                     </h2>
//                     <p className="text-neutral-400 text-base md:text-lg max-w-xl mx-auto">
//                         Set up takes minutes. Automation runs forever.
//                     </p>
//                 </div>

//                 {/* Steps */}
//                 <div className="relative">
//                     {/* connecting line */}
//                     <div className="hidden md:block absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />

//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
//                         {steps.map(({ number, icon: Icon, title, description, gradient }) => (
//                             <div key={number} className="relative flex flex-col items-center text-center">
//                                 {/* number badge */}
//                                 <div className="relative z-10 mb-6">
//                                     <div
//                                         className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${gradient} p-[1.5px]`}
//                                     >
//                                         <div className="h-full w-full rounded-2xl bg-black flex items-center justify-center">
//                                             <Icon className="h-6 w-6 text-white" strokeWidth={2} />
//                                         </div>
//                                     </div>
//                                     <span
//                                         className={`absolute -top-2 -right-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-gradient-to-br ${gradient} text-white`}
//                                     >
//                                         {number}
//                                     </span>
//                                 </div>

//                                 <h3 className="text-lg md:text-xl font-semibold text-white mb-3 leading-snug">
//                                     {title}
//                                 </h3>
//                                 <p className="text-neutral-400 text-sm leading-relaxed max-w-xs">
//                                     {description}
//                                 </p>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// }



"use client";

import { motion } from "framer-motion";
import { Link2, Settings2, Rocket } from "lucide-react";

const steps = [
    {
        number: "01",
        icon: Link2,
        title: "Connect your Instagram in seconds",
        description:
            "One click OAuth, no passwords shared, no sketchy third-party logins. Glide plugs straight into your account through Meta's official API.",
        gradient: "from-[#405DE6] to-[#833AB4]",
    },
    {
        number: "02",
        icon: Settings2,
        title: "Train your AI, set your triggers",
        description:
            "Pick your keywords, write your offer once, and let the AI learn how you talk. Comments and DMs both plug into the same automation.",
        gradient: "from-[#C13584] to-[#E1306C]",
    },
    {
        number: "03",
        icon: Rocket,
        title: "Go live and let it run",
        description:
            "From here it's hands-off — Glide replies, qualifies, and closes while you're posting content, sleeping, or doing literally anything else.",
        gradient: "from-[#F56040] to-[#FCAF45]",
    },
];

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="relative w-full bg-black py-24 px-5 overflow-hidden">
            {/* ambient glow */}
            <div className="pointer-events-none absolute inset-0 [background:radial-gradient(125%_125%_at_50%_0%,#000_35%,#1a0f2e_100%)]" />

            <div className="relative z-10 max-w-5xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <span className="inline-block text-sm font-medium tracking-wide bg-gradient-to-r from-[#833AB4] to-[#FD1D1D] bg-clip-text text-transparent mb-3">
                        Simple
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-b from-slate-50 to-neutral-500 bg-clip-text text-transparent mb-4">
                        How It Works
                    </h2>
                    <p className="text-neutral-400 text-base md:text-lg max-w-xl mx-auto">
                        Set up takes minutes. Automation runs forever.
                    </p>
                </motion.div>

                {/* Steps */}
                <div className="relative">
                    {/* base connecting line */}
                    <div className="hidden md:block absolute top-8 left-0 right-0 h-px bg-neutral-800" />

                    {/* animated fill line that "draws" left to right across all 3 steps */}
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 1.6, ease: "easeInOut", delay: 0.2 }}
                        style={{ transformOrigin: "left" }}
                        className="hidden md:block absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-[#405DE6] via-[#C13584] to-[#FCAF45]"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
                        {steps.map(({ number, icon: Icon, title, description, gradient }, i) => (
                            <motion.div
                                key={number}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.6 }}
                                transition={{
                                    duration: 0.6,
                                    delay: i * 0.5, // "first this, then this" stagger
                                    ease: "easeOut",
                                }}
                                className="relative flex flex-col items-center text-center"
                            >
                                {/* number badge */}
                                <motion.div
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true, amount: 0.6 }}
                                    transition={{
                                        duration: 0.5,
                                        delay: i * 0.5 + 0.15,
                                        ease: "backOut",
                                    }}
                                    className="relative z-10 mb-6"
                                >
                                    <div
                                        className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${gradient} p-[1.5px] shadow-lg shadow-black/40`}
                                    >
                                        <div className="h-full w-full rounded-2xl bg-black flex items-center justify-center">
                                            <Icon className="h-6 w-6 text-white" strokeWidth={2} />
                                        </div>
                                    </div>
                                    <span
                                        className={`absolute -top-2 -right-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-gradient-to-br ${gradient} text-white`}
                                    >
                                        {number}
                                    </span>

                                    {/* pulse ring on the badge to draw the eye in sequence */}
                                    <motion.span
                                        initial={{ opacity: 0.6, scale: 1 }}
                                        whileInView={{ opacity: 0, scale: 1.6 }}
                                        viewport={{ once: true, amount: 0.6 }}
                                        transition={{
                                            duration: 1,
                                            delay: i * 0.5 + 0.15,
                                            ease: "easeOut",
                                        }}
                                        className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${gradient}`}
                                    />
                                </motion.div>

                                <motion.h3
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.6 }}
                                    transition={{ duration: 0.5, delay: i * 0.5 + 0.25 }}
                                    className="text-lg md:text-xl font-semibold text-white mb-3 leading-snug"
                                >
                                    {title}
                                </motion.h3>

                                <motion.p
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.6 }}
                                    transition={{ duration: 0.5, delay: i * 0.5 + 0.35 }}
                                    className="text-neutral-400 text-sm leading-relaxed max-w-xs"
                                >
                                    {description}
                                </motion.p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}