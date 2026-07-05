"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Quote } from "lucide-react"

import { cn } from "@/lib/utils"
import { SectionHeading } from "./SectionHeading"

interface Testimonial {
  id: string
  quote: string
  name: string
  role: string
  company: string
  persona: "Agency" | "Ecommerce" | "Coach"
  initials: string
}

const FEATURED: Testimonial = {
  id: "featured",
  quote:
    "We manage Instagram for 40 clients. Glide replaced three full-time inbox managers and our average response time went from six hours to under two minutes.",
  name: "Dana Whitfield",
  role: "Founder",
  company: "Marrow Studio",
  persona: "Agency",
  initials: "DW",
}

const SUPPORTING: Testimonial[] = [
  {
    id: "ecommerce",
    quote:
      "Glide tagged and followed up with 1,200 abandoned-cart DMs in our first month. That alone paid for a year of the platform.",
    name: "Theo Marsh",
    role: "Head of Growth",
    company: "Coastform",
    persona: "Ecommerce",
    initials: "TM",
  },
  {
    id: "coach",
    quote:
      "My DMs used to run my life. Now Glide qualifies who's serious about coaching before I ever open the app.",
    name: "Priya Nair",
    role: "Founder",
    company: "Nair Coaching",
    persona: "Coach",
    initials: "PN",
  },
  {
    id: "agency-2",
    quote:
      "The AI actually sounds like us \u2014 not like a bot. Clients keep asking who's answering so fast.",
    name: "Jordan Ellis",
    role: "Operations Lead",
    company: "Ferren Digital",
    persona: "Agency",
    initials: "JE",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <SectionHeading
          icon={<Quote className="h-5 w-5" />}
          eyebrow="Customer stories"
          title="Built for the people running the inbox"
          subtitle="Agencies, ecommerce teams, and coaches all rely on Glide to keep up with conversations at scale."
        />

        <div className="mt-14 flex flex-col gap-6">
          <FeaturedTestimonialCard testimonial={FEATURED} />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {SUPPORTING.map((testimonial, index) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function FeaturedTestimonialCard({
  testimonial,
}: {
  testimonial: Testimonial
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl border border-border bg-card p-8 shadow-md md:p-12"
    >
      <Quote className="h-7 w-7 text-[#4F46E5]/30" />
      <p className="mt-4 max-w-3xl text-xl font-medium leading-relaxed text-foreground md:text-2xl">
        {testimonial.quote}
      </p>
      <TestimonialAttribution testimonial={testimonial} className="mt-6" />
    </motion.div>
  )
}

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: Testimonial
  index: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="flex flex-col rounded-2xl border border-border bg-card p-6"
    >
      <span className="inline-flex w-fit rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
        {testimonial.persona}
      </span>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground">
        {testimonial.quote}
      </p>
      <TestimonialAttribution testimonial={testimonial} className="mt-5" />
    </motion.div>
  )
}

function TestimonialAttribution({
  testimonial,
  className,
}: {
  testimonial: Testimonial
  className?: string
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-xs font-semibold text-[#4F46E5]">
        {testimonial.initials}
      </div>
      <div>
        <p className="text-sm font-medium text-foreground">
          {testimonial.name}
        </p>
        <p className="text-xs text-muted-foreground">
          {testimonial.role}, {testimonial.company}
        </p>
      </div>
    </div>
  )
}
