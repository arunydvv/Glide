"use client"

import * as React from "react"
import { motion, useInView, animate } from "framer-motion"
import { BarChart3 } from "lucide-react"
import { SectionHeading } from "./SectionHeading"

const MESSAGE_VOLUME = [40, 55, 48, 70, 65, 88, 96] as const
const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const

interface Metric {
  id: string
  value: number
  suffix: string
  prefix?: string
  label: string
}

const METRICS: Metric[] = [
  { id: "response", value: 94, suffix: "%", label: "Average response rate" },
  { id: "leads", value: 3.2, suffix: "x", label: "More leads captured" },
  {
    id: "revenue",
    value: 1.2,
    prefix: "$",
    suffix: "M+",
    label: "Revenue tracked through Glide",
  },
]

export function AnalyticsPreviewSection() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <SectionHeading
          icon={<BarChart3 className="h-5 w-5" />}
          eyebrow="Analytics"
          title="See exactly what's converting"
          subtitle="Every automation, every conversation, every lead — measured, so you always know what's working."
        />

        <div className="relative mt-16">
          <div className="rounded-2xl border border-border bg-card p-8 shadow-md md:p-10">
            <div className="mb-8 flex items-center justify-between">
              <h3 className="text-sm font-medium text-foreground">
                Message volume this week
              </h3>
              <span className="text-xs text-muted-foreground">Last 7 days</span>
            </div>

            <div className="flex h-40 items-end justify-between gap-3">
              {MESSAGE_VOLUME.map((value, index) => (
                <MessageBar
                  key={DAY_LABELS[index]}
                  value={value}
                  label={DAY_LABELS[index]}
                  index={index}
                />
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 md:absolute md:-bottom-10 md:left-1/2 md:mt-0 md:w-[90%] md:-translate-x-1/2">
            {METRICS.map((metric, index) => (
              <MetricStatCard key={metric.id} metric={metric} index={index} />
            ))}
          </div>
        </div>

        {/* Spacer to accommodate the overlapping metric row on desktop */}
        <div className="hidden h-14 md:block" aria-hidden="true" />
      </div>
    </section>
  )
}

function MessageBar({
  value,
  label,
  index,
}: {
  value: number
  label: string
  index: number
}) {
  const maxValue = Math.max(...MESSAGE_VOLUME)
  const heightPercent = (value / maxValue) * 100

  return (
    <div className="flex flex-1 flex-col items-center gap-2">
      <motion.div
        initial={{ height: "0%" }}
        whileInView={{ height: `${heightPercent}%` }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
        className="w-full rounded-t-md bg-[#4F46E5]/80"
        style={{ minHeight: 4 }}
      />
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  )
}

function MetricStatCard({
  metric,
  index,
}: {
  metric: Metric
  index: number
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-60px" })
  const [displayValue, setDisplayValue] = React.useState(0)

  React.useEffect(() => {
    if (!isInView) return
    const controls = animate(0, metric.value, {
      duration: 1.2,
      delay: index * 0.1,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplayValue(latest),
    })
    return () => controls.stop()
  }, [isInView, metric.value, index])

  const formatted =
    metric.value % 1 === 0
      ? Math.round(displayValue).toString()
      : displayValue.toFixed(1)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="rounded-2xl border border-border bg-background p-6 shadow-lg"
    >
      <p className="text-3xl font-semibold tracking-tight text-foreground">
        {metric.prefix}
        {formatted}
        {metric.suffix}
      </p>
      <p className="mt-1.5 text-sm text-muted-foreground">{metric.label}</p>
    </motion.div>
  )
}
