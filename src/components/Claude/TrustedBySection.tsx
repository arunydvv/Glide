"use client"

import { motion } from "framer-motion"

const LOGO_PLACEHOLDERS = [
  "Northline",
  "Coastform",
  "Marrow Studio",
  "Vale & Co",
  "Ferren",
  "Loomstack",
  "Paperlane",
] as const

export function TrustedBySection() {
  // Duplicated once so the marquee track can loop seamlessly at -50%.
  const track = [...LOGO_PLACEHOLDERS, ...LOGO_PLACEHOLDERS]

  return (
    <section className="border-y border-border bg-muted/40 py-10">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4 }}
          className="mb-6 text-center text-xs font-medium uppercase tracking-wide text-muted-foreground"
        >
          Trusted by 2,000+ agencies, coaches, and ecommerce brands
        </motion.p>

        <div
          className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
          aria-hidden="true"
        >
          <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-16 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
            {track.map((name, index) => (
              <span
                key={`${name}-${index}`}
                className="flex shrink-0 items-center text-lg font-semibold tracking-tight text-muted-foreground/50"
              >
                {name}
              </span>
            ))}
          </div>
        </div>

        {/* Accessible, non-animated list for screen readers */}
        <span className="sr-only">
          Client companies: {LOGO_PLACEHOLDERS.join(", ")}
        </span>
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  )
}
