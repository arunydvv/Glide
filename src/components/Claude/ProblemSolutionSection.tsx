"use client"

import { motion } from "framer-motion"
import { AlertCircle, Check, X } from "lucide-react"

import { SectionHeading } from "./SectionHeading"


const PAIN_POINTS = [
  "Replying to the same DM question dozens of times a day",
  "Hot leads going cold while your team catches up on comments",
  "No way to tell which conversations are actually worth your time",
  "Sales happening after hours, when nobody's watching the inbox",
] as const

const OUTCOMES = [
  "Glide answers instantly, in your voice, every time",
  "Every lead is qualified and tagged the moment they message",
  "Your team only sees the conversations ready to close",
  "Automations work around the clock, even while you sleep",
] as const

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
}

export function ProblemSolutionSection() {
  return (
    <section className="py-24 md:py-32"
      data-nav-theme="light"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <SectionHeading
          icon={<AlertCircle className="h-5 w-5" />}
          eyebrow="The problem"
          title="Instagram DMs don't scale. Until now."
          subtitle="Every comment and message is a potential sale — but only if someone's there to answer it fast."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={listVariants}
            className="rounded-2xl border border-border bg-muted/40 p-8"
          >
            <h3 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
              Without Glide
            </h3>
            <ul className="mt-6 flex flex-col gap-4">
              {PAIN_POINTS.map((point) => (
                <motion.li
                  key={point}
                  variants={itemVariants}
                  className="flex items-start gap-3 text-base leading-relaxed text-foreground"
                >
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <span>{point}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={listVariants}
            className="rounded-2xl border-2 border-[#4F46E5]/20 bg-card p-8 shadow-md"
          >
            <h3 className="text-sm font-medium uppercase tracking-wide text-[#4F46E5]">
              With Glide
            </h3>
            <ul className="mt-6 flex flex-col gap-4">
              {OUTCOMES.map((outcome) => (
                <motion.li
                  key={outcome}
                  variants={itemVariants}
                  className="flex items-start gap-3 text-base leading-relaxed text-foreground"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF]">
                    <Check className="h-3 w-3 text-[#4F46E5]" />
                  </span>
                  <span>{outcome}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
