"use client"

import Link from "next/link"
import { motion } from "framer-motion"

import { Button } from "@/components/ui/button"

export function FinalCTASection() {
  return (
    <section className="relative overflow-hidden py-28 md:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 mx-auto h-[380px] max-w-2xl -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(79,70,229,0.14),transparent)] blur-2xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto flex max-w-2xl flex-col items-center px-6 text-center"
      >
        <h2 className="text-4xl font-semibold leading-[1.1] tracking-tight text-foreground md:text-5xl">
          Your inbox is ready to run itself.
        </h2>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
          Start free for 14 days and see every conversation Glide would have
          caught this week.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button asChild size="lg">
            <Link href="/sign-up">Start free trial</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/contact">Talk to sales</Link>
          </Button>
        </div>

        <p className="mt-4 text-sm text-muted-foreground">
          No credit card required &middot; Cancel anytime
        </p>
      </motion.div>
    </section>
  )
}
