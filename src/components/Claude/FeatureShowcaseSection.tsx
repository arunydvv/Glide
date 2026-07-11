"use client"

import * as React from "react"
import { motion, useInView } from "framer-motion"
import { ArrowRight, MessageCircle, Send, Tag, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

interface FeaturePanelData {
  id: string
  eyebrow: string
  title: string
  description: string
  icon: React.ReactNode
  visual: React.ReactNode
}

const PANELS: FeaturePanelData[] = [
  {
    id: "keyword-automation",
    eyebrow: "Keyword automation",
    title: "Never miss a buying signal",
    description:
      "Say a customer comments \u201cprice\u201d on your latest post. Glide catches it instantly and starts the exact conversation that turns a comment into a sale.",
    icon: <Zap className="h-4 w-4" />,
    visual: <KeywordTriggerVisual />,
  },
  {
    id: "ai-sales-assistant",
    eyebrow: "AI sales assistant",
    title: "An assistant that actually knows your business",
    description:
      "Trained on your FAQs, pricing, and policies, Glide's assistant answers like a team member who's read every document twice.",
    icon: <MessageCircle className="h-4 w-4" />,
    visual: <AIAssistantVisual />,
  },
  {
    id: "lead-capture",
    eyebrow: "Lead capture & tagging",
    title: "Every conversation, automatically organized",
    description:
      "Leads get tagged by intent and interest the moment they message you, so your team opens the inbox to a sorted list, not a pile.",
    icon: <Tag className="h-4 w-4" />,
    visual: <LeadTaggingVisual />,
  },
  {
    id: "broadcast",
    eyebrow: "Broadcast campaigns",
    title: "Reach your whole audience in one send",
    description:
      "Launch a product, announce a drop, or follow up on abandoned carts — scheduled or instant, to exactly the segment you choose.",
    icon: <Send className="h-4 w-4" />,
    visual: <BroadcastVisual />,
  },
]

export function FeatureShowcaseSection() {
  const [activeIndex, setActiveIndex] = React.useState(0)

  return (
    <section className="py-24 md:py-32 bg-[#EEE2DC]">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-[auto_1fr]">
          {/* Progress rail — desktop only */}
          <div className="relative hidden md:block">
            <div className="sticky top-32 flex flex-col gap-8">
              {PANELS.map((panel, index) => (
                <div key={panel.id} className="flex items-center gap-3">
                  <span
                    className={cn(
                      "h-8 w-0.5 rounded-full transition-colors duration-300",
                      index === activeIndex ? "bg-[#4F46E5]" : "bg-border"
                    )}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-28">
            {PANELS.map((panel, index) => (
              <FeaturePanel
                key={panel.id}
                panel={panel}
                reversed={index % 2 === 1}
                onActivate={() => setActiveIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function FeaturePanel({
  panel,
  reversed,
  onActivate,
}: {
  panel: FeaturePanelData
  reversed: boolean
  onActivate: () => void
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { amount: 0.5, margin: "-10% 0px -10% 0px" })

  React.useEffect(() => {
    if (isInView) onActivate()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView])

  return (
    <div
      ref={ref}
      className={cn(
        "grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16",
        reversed && "md:[direction:rtl]"
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="md:[direction:ltr]"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] px-3 py-1 text-xs font-medium text-[#4F46E5]">
          {panel.icon}
          {panel.eyebrow}
        </span>
        <h3 className="mt-5 text-2xl font-semibold leading-tight tracking-tight text-foreground md:text-3xl">
          {panel.title}
        </h3>
        <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
          {panel.description}
        </p>
        <button className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-[#4F46E5]">
          Learn more
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="md:[direction:ltr]"
      >
        {panel.visual}
      </motion.div>
    </div>
  )
}

function VisualFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      {children}
    </div>
  )
}

function KeywordTriggerVisual() {
  return (
    <VisualFrame>
      <div className="flex flex-col gap-4 text-sm">
        <TriggerNode label="Comment contains \u201cprice\u201d" tone="neutral" />
        <Connector />
        <TriggerNode label="Send pricing DM automatically" tone="accent" />
        <Connector />
        <TriggerNode label="Tag contact as \u201cPricing inquiry\u201d" tone="success" />
      </div>
    </VisualFrame>
  )
}

function TriggerNode({
  label,
  tone,
}: {
  label: string
  tone: "neutral" | "accent" | "success"
}) {
  const toneClasses = {
    neutral: "border-border bg-muted/50 text-foreground",
    accent: "border-[#4F46E5]/30 bg-[#EEF2FF] text-[#4338CA]",
    success: "border-emerald-200 bg-emerald-50 text-emerald-700",
  } as const

  return (
    <div
      className={cn(
        "rounded-lg border px-4 py-3 font-medium",
        toneClasses[tone]
      )}
    >
      {label}
    </div>
  )
}

function Connector() {
  return <div className="ml-4 h-4 w-px bg-border" />
}

function AIAssistantVisual() {
  return (
    <VisualFrame>
      <div className="flex flex-col gap-3">
        <div className="max-w-[85%] self-start rounded-2xl rounded-bl-sm bg-muted px-4 py-2.5 text-sm text-foreground">
          Do you have a payment plan option?
        </div>
        <div className="max-w-[85%] self-end rounded-2xl rounded-br-sm bg-[#4F46E5] px-4 py-2.5 text-sm text-white">
          Yes — we offer 3-month and 6-month plans. Want me to send the
          breakdown?
        </div>
        <div className="mt-1 flex items-center gap-1.5 self-end text-xs text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-[#4F46E5]" />
          Answered using your pricing FAQ
        </div>
      </div>
    </VisualFrame>
  )
}

function LeadTaggingVisual() {
  const rows = [
    { name: "Jordan Ellis", tag: "High intent", tone: "accent" as const },
    { name: "Priya N.", tag: "Pricing inquiry", tone: "neutral" as const },
    { name: "sam_creates", tag: "Support", tone: "warning" as const },
  ]

  return (
    <VisualFrame>
      <div className="flex flex-col divide-y divide-border">
        {rows.map((row) => (
          <div
            key={row.name}
            className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
          >
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-muted" />
              <span className="text-sm font-medium text-foreground">
                {row.name}
              </span>
            </div>
            <TagPill tone={row.tone}>{row.tag}</TagPill>
          </div>
        ))}
      </div>
    </VisualFrame>
  )
}

function TagPill({
  tone,
  children,
}: {
  tone: "accent" | "neutral" | "warning"
  children: React.ReactNode
}) {
  const toneClasses = {
    accent: "bg-[#EEF2FF] text-[#4338CA]",
    neutral: "bg-muted text-muted-foreground",
    warning: "bg-amber-50 text-amber-700",
  } as const

  return (
    <span
      className={cn(
        "rounded-full px-2.5 py-1 text-xs font-medium",
        toneClasses[tone]
      )}
    >
      {children}
    </span>
  )
}

function BroadcastVisual() {
  return (
    <VisualFrame>
      <div className="flex flex-col gap-4">
        <div className="rounded-lg border border-border bg-muted/40 px-4 py-3 text-sm text-foreground">
          \u201cOur summer collection just dropped \u2014 first 50 replies get free
          shipping.\u201d
        </div>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Segment: Engaged past 30 days</span>
          <span className="font-medium text-foreground">4,218 recipients</span>
        </div>
        <button className="self-start rounded-lg bg-[#4F46E5] px-4 py-2 text-xs font-medium text-white">
          Schedule broadcast
        </button>
      </div>
    </VisualFrame>
  )
}
