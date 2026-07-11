"use client";

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import {
  Sparkles,
  Check,
  ChevronLeft,
  Info,
  Camera,
  Mic,
  Heart,
  Image as ImageIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"

const CUSTOMER_MSG = "Hey! Do you deliver to Bangalore? Is COD available?"
const AGENT_MSG =
  "Yes, we deliver pan-India including Bangalore, and COD is available! Sending you the link now — just enter your PIN code and you're good to go 😊"

type Phase =
  | "idle"
  | "customer-typing"
  | "customer-sent"
  | "agent-typing-indicator"
  | "agent-typing"
  | "agent-sent"
  | "tagged"

const PHASE_ORDER: Phase[] = [
  "idle",
  "customer-typing",
  "customer-sent",
  "agent-typing-indicator",
  "agent-typing",
  "agent-sent",
  "tagged",
]

/** Reveals `text` one character at a time while `active` is true. */
function useTypewriter(text: string, active: boolean, speedMs = 24) {
  const [output, setOutput] = React.useState("")

  React.useEffect(() => {
    if (!active) {
      setOutput("")
      return
    }
    let i = 0
    setOutput("")
    const interval = setInterval(() => {
      i += 1
      setOutput(text.slice(0, i))
      if (i >= text.length) clearInterval(interval)
    }, speedMs)
    return () => clearInterval(interval)
  }, [active, text, speedMs])

  return output
}

/** Simple faceless boy silhouette avatar — no external photo dependency. */
function FacelessAvatar() {
  return (
    <svg viewBox="0 0 80 80" className="h-full w-full">
      <defs>
        <linearGradient id="avatarBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4F46E5" />
          <stop offset="100%" stopColor="#3797F0" />
        </linearGradient>
      </defs>
      <rect width="80" height="80" fill="url(#avatarBg)" />
      {/* shoulders/body */}
      <circle cx="40" cy="92" r="34" fill="#1F2430" />
      {/* head, viewed from behind — no face features */}
      <circle cx="40" cy="38" r="18" fill="#2B3140" />
      {/* hair texture strokes */}
      <path
        d="M24 32c2-10 10-16 16-16s14 6 16 16c-3-2-7-3-16-3s-13 1-16 3z"
        fill="#141824"
      />
    </svg>
  )
}

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion()
  const [phase, setPhase] = React.useState<Phase>(
    prefersReducedMotion ? "tagged" : "idle"
  )

  const customerSpeed = 22
  const agentSpeed = 18

  const customerText = useTypewriter(
    CUSTOMER_MSG,
    phase === "customer-typing",
    customerSpeed
  )
  const agentText = useTypewriter(AGENT_MSG, phase === "agent-typing", agentSpeed)

  // Drives the whole demo on a loop.
  React.useEffect(() => {
    if (prefersReducedMotion) return
    let cancelled = false
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

    async function run() {
      while (!cancelled) {
        setPhase("idle")
        await wait(700)
        if (cancelled) return

        setPhase("customer-typing")
        await wait(CUSTOMER_MSG.length * customerSpeed + 400)
        if (cancelled) return

        setPhase("customer-sent")
        await wait(700)
        if (cancelled) return

        setPhase("agent-typing-indicator")
        await wait(1300)
        if (cancelled) return

        setPhase("agent-typing")
        await wait(AGENT_MSG.length * agentSpeed + 400)
        if (cancelled) return

        setPhase("agent-sent")
        await wait(500)
        if (cancelled) return

        setPhase("tagged")
        await wait(4200)
      }
    }

    run()
    return () => {
      cancelled = true
    }
  }, [prefersReducedMotion])

  const idx = PHASE_ORDER.indexOf(phase)
  const showCustomer = idx >= PHASE_ORDER.indexOf("customer-typing")
  const customerDone = idx > PHASE_ORDER.indexOf("customer-typing")
  const showAgentIndicator = phase === "agent-typing-indicator"
  const showAgent = idx >= PHASE_ORDER.indexOf("agent-typing")
  const agentDone = idx > PHASE_ORDER.indexOf("agent-typing")
  const showTag = phase === "tagged"

  return (
    <section
      data-nav-theme="dark"
      className="relative overflow-hidden pb-20 pt-30 md:pb-28 md:pt-40"
    >
      {/* ---- Full-bleed background image ---- */}
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <Image
          src="/hero_image.jpg"
          alt=""
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/55" />
      </div>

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
          <h1 className="mt-6 text-4xl font-heading font-bold leading-[1.05] tracking-tight text-white md:text-6xl">
            Engage smarter,
            <br />
            Not harder.
          </h1>

          <p className="mt-6 max-w-lg text-lg font-mono leading-relaxed text-white/80 md:text-xl">
            Glide replies to comments and DMs, qualifies leads, and hands you
            the ones ready to buy — before your team even opens the inbox.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild size="lg">
              <Link href="/sign-up">Start free trial</Link>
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

        {/* ---------------- Instagram DM mockup ---------------- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="overflow-hidden rounded-2xl border border-white/15 bg-transparent shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-3">
                <ChevronLeft className="h-5 w-5 text-white/80" />
                <div
                  className="h-9 w-9 shrink-0 rounded-full p-[2px]"
                  style={{
                    background:
                      "conic-gradient(from 90deg, #FEDA75, #FA7E1E, #D62976, #962FBF, #4F5BD5)",
                  }}
                >
                  <div className="h-full w-full overflow-hidden rounded-full border-2 border-black/60">
                    <FacelessAvatar />
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    arunydvv
                  </p>
                  <p className="text-[11px] text-white/50">Active 2m ago</p>
                </div>
              </div>
              <Info className="h-5 w-5 text-white/70" />
            </div>

            {/* Chat body — transparent */}
            <div className="flex min-h-[240px] flex-col justify-end gap-2 bg-transparent px-4 py-5">
              {showCustomer && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="max-w-[78%] self-start rounded-2xl rounded-bl-sm bg-[#3A3B3C] px-4 py-2.5 text-sm text-white"
                >
                  {customerDone ? CUSTOMER_MSG : customerText}
                  {!customerDone && (
                    <span className="ml-0.5 inline-block h-[1em] w-[2px] animate-pulse bg-white/80 align-middle" />
                  )}
                </motion.div>
              )}

              {showAgentIndicator && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="flex max-w-[60%] items-center gap-1 self-end rounded-2xl rounded-br-sm bg-[#3797F0] px-4 py-3"
                >
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/80 [animation-delay:-0.2s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/80 [animation-delay:-0.1s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/80" />
                </motion.div>
              )}

              {showAgent && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="max-w-[78%] self-end rounded-2xl rounded-br-sm bg-[#3797F0] px-4 py-2.5 text-sm text-white"
                >
                  {agentDone ? AGENT_MSG : agentText}
                  {!agentDone && (
                    <span className="ml-0.5 inline-block h-[1em] w-[2px] animate-pulse bg-white/80 align-middle" />
                  )}
                </motion.div>
              )}
            </div>

            {/* Lead-captured toast */}
            <div className="px-4">
              {showTag && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-3 flex items-center gap-2 rounded-full bg-[#EEF2FF]/95 px-3 py-1.5 text-xs font-medium text-[#4338CA] shadow-sm backdrop-blur"
                >
                  <Check className="h-3.5 w-3.5" />
                  Lead captured &amp; tagged &ldquo;High intent&rdquo;
                </motion.div>
              )}
            </div>

            {/* IG-style compose bar */}
            <div className="flex items-center gap-3 border-t border-white/10 px-4 py-3">
              <Camera className="h-6 w-6 shrink-0 text-white/70" />
              <div className="flex-1 rounded-full border border-white/25 px-4 py-2 text-sm text-white/40">
                Message...
              </div>
              <Mic className="h-5 w-5 shrink-0 text-white/70" />
              <ImageIcon className="h-5 w-5 shrink-0 text-white/70" />
              <Heart className="h-5 w-5 shrink-0 text-white/70" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}