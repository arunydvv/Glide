"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Bell, MessageSquareText, Tag, Zap } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SectionHeading } from "./SectionHeading"


interface FlowNode {
  id: string
  label: string
  icon: React.ReactNode
}

const FLOW_NODES: FlowNode[] = [
  { id: "trigger", label: "Keyword detected", icon: <Zap className="h-4 w-4" /> },
  {
    id: "reply",
    label: "Send AI reply",
    icon: <MessageSquareText className="h-4 w-4" />,
  },
  { id: "tag", label: "Tag as lead", icon: <Tag className="h-4 w-4" /> },
  { id: "notify", label: "Notify your team", icon: <Bell className="h-4 w-4" /> },
]

const PULSE_DURATION = 3.2

export function AutomationBuilderPreviewSection() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <SectionHeading
          icon={<Zap className="h-5 w-5" />}
          eyebrow="Automation builder"
          title="As simple as it looks. As powerful as you need."
          subtitle="Drag, connect, and launch multi-step conversation flows — no code, no engineer required."
        />

        <div className="relative mt-14 overflow-hidden rounded-3xl border border-border bg-card p-10 shadow-lg md:p-16">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.4] [background-image:radial-gradient(circle,theme(colors.border)_1px,transparent_1px)] [background-size:22px_22px]"
          />

          <div className="relative flex flex-col items-stretch gap-0 md:flex-row md:items-center md:justify-between">
            {FLOW_NODES.map((node, index) => (
              <React.Fragment key={node.id}>
                <FlowNodeCard node={node} index={index} />
                {index < FLOW_NODES.length - 1 && <FlowConnector index={index} />}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <Button asChild size="lg">
            <Link href="/sign-up">Build your first automation free</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

function FlowNodeCard({ node, index }: { node: FlowNode; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="relative z-10 flex items-center gap-3 rounded-xl border border-border bg-background px-5 py-4 shadow-sm md:w-52"
    >
      <motion.span
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#4F46E5]"
        animate={{
          boxShadow: [
            "0 0 0 0 rgba(79,70,229,0)",
            "0 0 0 6px rgba(79,70,229,0.12)",
            "0 0 0 0 rgba(79,70,229,0)",
          ],
        }}
        transition={{
          duration: PULSE_DURATION,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * (PULSE_DURATION / FLOW_NODES.length),
        }}
      >
        {node.icon}
      </motion.span>
      <span className="text-sm font-medium text-foreground">{node.label}</span>
    </motion.div>
  )
}

function FlowConnector({ index }: { index: number }) {
  return (
    <div className="relative flex shrink-0 items-center justify-center py-2 md:h-px md:w-12 md:py-0">
      {/* Mobile: vertical connector */}
      <svg
        viewBox="0 0 2 32"
        className="h-8 w-0.5 text-border md:hidden"
        aria-hidden="true"
      >
        <line x1="1" y1="0" x2="1" y2="32" stroke="currentColor" strokeWidth="2" />
        <motion.line
          x1="1"
          y1="0"
          x2="1"
          y2="32"
          stroke="#4F46E5"
          strokeWidth="2"
          strokeDasharray="8 24"
          animate={{ strokeDashoffset: [32, 0] }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            ease: "linear",
            delay: index * 0.3,
          }}
        />
      </svg>

      {/* Desktop: horizontal connector */}
      <svg
        viewBox="0 0 48 2"
        className="hidden h-0.5 w-12 text-border md:block"
        aria-hidden="true"
      >
        <line x1="0" y1="1" x2="48" y2="1" stroke="currentColor" strokeWidth="2" />
        <motion.line
          x1="0"
          y1="1"
          x2="48"
          y2="1"
          stroke="#4F46E5"
          strokeWidth="2"
          strokeDasharray="10 30"
          animate={{ strokeDashoffset: [40, 0] }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            ease: "linear",
            delay: index * 0.3,
          }}
        />
      </svg>
    </div>
  )
}
