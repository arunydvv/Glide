"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Activity, BookOpen, LifeBuoy, Sparkles, TrendingUp } from "lucide-react"
import { SectionHeading } from "./SectionHeading"


interface AICard {
  id: string
  icon: React.ReactNode
  title: string
  description: string
}

const SUPPORTING_CARDS: AICard[] = [
  {
    id: "support",
    icon: <LifeBuoy className="h-5 w-5" />,
    title: "AI support assistant",
    description:
      "Resolves order status, returns, and common questions instantly — escalating to your team only when it should.",
  },
  {
    id: "training",
    icon: <BookOpen className="h-5 w-5" />,
    title: "Custom AI training",
    description:
      "Upload your FAQs, policies, and product info once. Glide's assistant learns your business, not a generic script.",
  },
  {
    id: "sentiment",
    icon: <Activity className="h-5 w-5" />,
    title: "Sentiment analysis",
    description:
      "Flags frustrated or at-risk conversations in real time, so nothing important slips through unnoticed.",
  },
]

export function AIFeaturesSection() {
  return (
    <section className="py-24 md:py-32 bg-[#]">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <SectionHeading
          icon={<Sparkles className="h-5 w-5" />}
          eyebrow="AI, built in"
          title="Not a chatbot. A teammate that never clocks out."
          subtitle="Every AI capability in Glide is trained specifically on your business — not a generic script."
        />

        <div className="mt-14 grid grid-cols-1 gap-6">
          <FeaturedAssistantCard />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {SUPPORTING_CARDS.map((card, index) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="rounded-2xl border border-border bg-card p-7"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#4F46E5]">
                  {card.icon}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function FeaturedAssistantCard() {
  const [showReply, setShowReply] = React.useState(false)
  const ref = React.useRef<HTMLDivElement>(null)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      onViewportEnter={() => {
        const timer = setTimeout(() => setShowReply(true), 1200)
        return () => clearTimeout(timer)
      }}
      transition={{ duration: 0.5 }}
      className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-border bg-card p-8 md:grid-cols-2 md:p-10"
    >
      <div>
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#4F46E5]">
          <TrendingUp className="h-5 w-5" />
        </div>
        <h3 className="mt-5 text-xl font-semibold text-foreground">
          AI sales assistant
        </h3>
        <p className="mt-3 max-w-sm text-base leading-relaxed text-muted-foreground">
          Handles objections, recommends the right product, and moves the
          conversation toward checkout — all without a script that sounds
          like a robot wrote it.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-muted/30 p-5">
        <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-background px-4 py-2.5 text-sm text-foreground shadow-sm">
          Is the annual plan worth it over monthly?
        </div>

        <div className="mt-3 flex justify-end">
          {!showReply ? (
            <div className="flex items-center gap-1 rounded-2xl rounded-br-sm bg-[#4F46E5] px-4 py-3">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/80 [animation-delay:-0.2s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/80 [animation-delay:-0.1s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/80" />
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-[85%] rounded-2xl rounded-br-sm bg-[#4F46E5] px-4 py-2.5 text-sm text-white"
            >
              For your usage, annual saves about 30% \u2014 want me to switch
              your cart to the annual plan?
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
