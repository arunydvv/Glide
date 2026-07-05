"use client"

import * as React from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { Check, CreditCard } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { SectionHeading } from "./Claude/SectionHeading"

type BillingPeriod = "monthly" | "annual"

interface PricingTier {
  id: string
  name: string
  description: string
  monthlyPrice: number | null
  annualPrice: number | null
  isCustom?: boolean
  isFeatured?: boolean
  features: string[]
  ctaLabel: string
  ctaHref: string
}

const TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    description: "For solo creators and small businesses getting started.",
    monthlyPrice: 29,
    annualPrice: 23,
    features: [
      "1 connected Instagram account",
      "Keyword-triggered automations",
      "AI conversation assistant",
      "Basic analytics",
    ],
    ctaLabel: "Start free trial",
    ctaHref: "/signup?plan=starter",
  },
  {
    id: "growth",
    name: "Growth",
    description: "For teams turning conversations into consistent revenue.",
    monthlyPrice: 79,
    annualPrice: 63,
    isFeatured: true,
    features: [
      "3 connected Instagram accounts",
      "AI sales & support assistants",
      "Lead scoring and segmentation",
      "Broadcast campaigns",
      "Team collaboration (up to 5 seats)",
    ],
    ctaLabel: "Start free trial",
    ctaHref: "/signup?plan=growth",
  },
  {
    id: "scale",
    name: "Scale",
    description: "For agencies and multi-brand teams managing volume.",
    monthlyPrice: 199,
    annualPrice: 159,
    features: [
      "10 connected Instagram accounts",
      "Custom AI training",
      "Advanced analytics & journeys",
      "Role-based team access",
      "Priority support",
    ],
    ctaLabel: "Start free trial",
    ctaHref: "/signup?plan=scale",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "For agencies white-labeling Glide for their own clients.",
    monthlyPrice: null,
    annualPrice: null,
    isCustom: true,
    features: [
      "Unlimited connected accounts",
      "White-label mode",
      "Client management & billing",
      "Dedicated account manager",
    ],
    ctaLabel: "Talk to sales",
    ctaHref: "/contact",
  },
]

export function PricingSection() {
  const [period, setPeriod] = React.useState<BillingPeriod>("annual")

  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <SectionHeading
          icon={<CreditCard className="h-5 w-5" />}
          eyebrow="Pricing"
          title="Simple pricing that scales with you"
          subtitle="Start free for 14 days. No credit card required, no setup fees, cancel anytime."
        />

        <div className="mt-10 flex justify-center">
          <BillingToggle period={period} onChange={setPeriod} />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {TIERS.map((tier) => (
            <PricingCard key={tier.id} tier={tier} period={period} />
          ))}
        </div>
      </div>
    </section>
  )
}

function BillingToggle({
  period,
  onChange,
}: {
  period: BillingPeriod
  onChange: (period: BillingPeriod) => void
}) {
  return (
    <div className="relative inline-flex items-center rounded-full border border-border bg-muted/50 p-1">
      <motion.div
        className="absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-background shadow-sm"
        animate={{ x: period === "monthly" ? 2 : "calc(100% + 6px)" }}
        transition={{ type: "spring", stiffness: 400, damping: 32 }}
      />
      <button
        onClick={() => onChange("monthly")}
        className={cn(
          "relative z-10 rounded-full px-5 py-2 text-sm font-medium transition-colors",
          period === "monthly" ? "text-foreground" : "text-muted-foreground"
        )}
      >
        Monthly
      </button>
      <button
        onClick={() => onChange("annual")}
        className={cn(
          "relative z-10 flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-colors",
          period === "annual" ? "text-foreground" : "text-muted-foreground"
        )}
      >
        Annual
        <span className="rounded-full bg-[#EEF2FF] px-2 py-0.5 text-xs font-medium text-[#4F46E5]">
          Save 20%
        </span>
      </button>
    </div>
  )
}

function PricingCard({
  tier,
  period,
}: {
  tier: PricingTier
  period: BillingPeriod
}) {
  const price = period === "monthly" ? tier.monthlyPrice : tier.annualPrice

  return (
    <div
      className={cn(
        "relative flex flex-col rounded-2xl border p-7",
        tier.isFeatured
          ? "border-2 border-[#4F46E5]/30 bg-card shadow-md"
          : "border-border bg-card"
      )}
    >
      {tier.isFeatured && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#4F46E5] px-3 py-1 text-xs font-medium text-white">
          Most popular
        </span>
      )}

      <h3 className="text-lg font-semibold text-foreground">{tier.name}</h3>
      <p className="mt-1.5 text-sm text-muted-foreground">
        {tier.description}
      </p>

      <div className="mt-6 flex h-12 items-end gap-1">
        {tier.isCustom ? (
          <span className="text-3xl font-semibold tracking-tight text-foreground">
            Custom
          </span>
        ) : (
          <AnimatePresence mode="wait">
            <motion.span
              key={`${tier.id}-${period}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="flex items-end gap-1"
            >
              <span className="text-3xl font-semibold tracking-tight text-foreground">
                ${price}
              </span>
              <span className="pb-1 text-sm text-muted-foreground">
                /month
              </span>
            </motion.span>
          </AnimatePresence>
        )}
      </div>

      <Button
        asChild
        size="lg"
        variant={tier.isFeatured ? "default" : "outline"}
        className="mt-6"
      >
        <Link href={tier.ctaHref}>{tier.ctaLabel}</Link>
      </Button>

      <ul className="mt-7 flex flex-col gap-3">
        {tier.features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-2.5 text-sm text-foreground"
          >
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
