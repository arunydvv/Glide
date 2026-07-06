"use client";

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import { Sparkles, Check } from "lucide-react"

import { Button } from "@/components/ui/button"

type DemoStep = "idle" | "typing" | "replied" | "tagged"

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion()
  const [step, setStep] = React.useState<DemoStep>(
    prefersReducedMotion ? "tagged" : "idle"
  )

  React.useEffect(() => {
    if (prefersReducedMotion) return

    const timers = [
      setTimeout(() => setStep("typing"), 900),
      setTimeout(() => setStep("replied"), 2200),
      setTimeout(() => setStep("tagged"), 3000),
    ]
    return () => timers.forEach(clearTimeout)
  }, [prefersReducedMotion])

  return (
    <section
      data-nav-theme="dark"
      className="relative overflow-hidden pb-20  pt-30 md:pb-28 md:pt-40  ">
      {/* ---- Full-bleed background image ---- */}
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <Image
          src="/hero_image.jpg"
          alt=""
          fill
          priority
          className="object-cover"
        />
        {/* Dark gradient overlay — keeps white text legible over any part of the photo */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/55" />
      </div>

      {/* Existing radial glow, kept as an extra depth layer above the photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-24 -z-10 mx-auto h-[420px] max-w-3xl bg-[radial-gradient(closest-side,rgba(79,70,229,0.25),transparent)] blur-2xl"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 md:grid-cols-[1fr_1.1fr] md:gap-12 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-wide text-white/90 backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-white" />
            AI Instagram automation
          </span>
          <h1 className="mt-6 text-4xl  font-heading font-bold leading-[1.05] tracking-tight text-white md:text-6xl">
            Engage smarter,
            <br />
            Not harder.
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/80 md:text-xl">
            Glide replies to comments and DMs, qualifies leads, and hands you
            the ones ready to buy — before your team even opens the inbox.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild size="lg">
              <Link href="/signup">Start free trial</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 bg-white/5 text-white hover:bg-white/10"
            >
              <Link href="#demo">See how it works</Link>
            </Button>
          </div>

          <p className="mt-4 text-sm text-white/60">
            Free 14-day trial &middot; No credit card required
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="overflow-hidden rounded-2xl border  border-white bg-card shadow-lg">
            <div className="flex items-center gap-3 border-b border-border px-5 py-4">
              <div className="h-8 w-8 rounded-full bg-muted" />
              <div>
                <p className="text-sm font-medium text-white">
                  @studio.northline
                </p>
                <p className="text-xs text-white/60">
                  Instagram &middot; DM
                </p>
              </div>
            </div>

            <div className="flex min-h-[220px] flex-col justify-end gap-3 px-5 py-6">
              <div className="max-w-[75%] self-start rounded-2xl rounded-bl-sm bg-muted px-4 py-2.5 bg-white text-sm text-foreground">
                Hey! Do you ship the ceramic set internationally?
              </div>

              {step !== "idle" && (
                <TypingOrReply
                  step={step}
                  message="Yes! We ship worldwide — I can send you a link with shipping already calculated for your country."
                />
              )}
            </div>

            <div
              className={`flex items-center gap-2 border-t border-border px-5 py-3 text-xs font-medium transition-colors duration-300 ${step === "tagged"
                  ? "bg-[#EEF2FF] text-[#4338CA]"
                  : "bg-muted/50 text-muted-foreground"
                }`}
            >
              <Check
                className={`h-3.5 w-3.5 transition-opacity duration-300 ${step === "tagged" ? "opacity-100" : "opacity-0"
                  }`}
              />
              {step === "tagged"
                ? "Lead captured & tagged \u201cHigh intent\u201d"
                : "Waiting for reply\u2026"}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function TypingOrReply({
  step,
  message,
}: {
  step: DemoStep
  message: string
}) {
  if (step === "typing") {
    return (
      <div className="flex max-w-[75%] items-center gap-1 self-end rounded-2xl rounded-br-sm bg-[#4F46E5] px-4 py-3">
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/80 [animation-delay:-0.2s]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/80 [animation-delay:-0.1s]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/80" />
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="max-w-[75%] self-end rounded-2xl rounded-br-sm bg-[#4F46E5] px-4 py-2.5 text-sm text-white"
    >
      {message}
    </motion.div>
  )
}
