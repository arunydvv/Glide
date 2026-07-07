"use client"

import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronDown, MessageCircleQuestion } from "lucide-react"

import { cn } from "@/lib/utils"

interface FAQItem {
  id: string
  question: string
  answer: string
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: "account-safety",
    question: "Will using Glide put my Instagram account at risk?",
    answer:
      "No. Glide connects through Instagram's official Messaging API, the same integration Meta approves for business use \u2014 not a workaround or scraper that could get an account flagged.",
  },
  {
    id: "ai-quality",
    question: "Will the AI sound robotic, or can it match my brand's voice?",
    answer:
      "Glide's assistant is trained on your FAQs, tone, and past conversations, so replies read like your team wrote them. You can review and adjust its responses at any time.",
  },
  {
    id: "team",
    question: "Can my whole team use Glide together?",
    answer:
      "Yes. Every plan above Starter includes shared workspaces, role-based permissions, and activity logs, so your team can collaborate on the same automations and conversations.",
  },
  {
    id: "security",
    question: "How is customer data handled and secured?",
    answer:
      "Conversation and contact data is encrypted in transit and at rest, access is controlled by role-based permissions, and you can export or delete data on request.",
  },
  {
    id: "technical-skill",
    question: "Do I need to know how to code to build automations?",
    answer:
      "No. The visual builder is entirely drag-and-drop, and most teams launch their first automation using a ready-made template in under ten minutes.",
  },
  {
    id: "cancellation",
    question: "Can I cancel or change my plan at any time?",
    answer:
      "Yes \u2014 there are no contracts. Upgrade, downgrade, or cancel from your billing dashboard whenever you need to, effective at the end of your current cycle.",
  },
]

export function FAQSection() {
  const [openId, setOpenId] = React.useState<string | null>(FAQ_ITEMS[0].id)

  return (
    <section
      data-nav-theme="light"
      className="bg-[#0A0A0C] py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6 md:px-12">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white">
            <MessageCircleQuestion className="h-5 w-5" />
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Frequently asked questions
          </h2>
          <p className="max-w-xl text-lg text-white/60">
            Everything teams ask before bringing Glide into their workflow.
          </p>
        </div>

        <div className="mt-12 flex flex-col divide-y divide-white/10">
          {FAQ_ITEMS.map((item) => (
            <FAQRow
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() =>
                setOpenId((current) => (current === item.id ? null : item.id))
              }
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQRow({
  item,
  isOpen,
  onToggle,
}: {
  item: FAQItem
  isOpen: boolean
  onToggle: () => void
}) {
  const contentId = `faq-content-${item.id}`
  const buttonId = `faq-trigger-${item.id}`

  return (
    <div className="py-2">
      <button
        id={buttonId}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={contentId}
        className="flex w-full items-center justify-between gap-4 py-4 text-left"
      >
        <span className="text-base font-medium text-white md:text-lg">
          {item.question}
        </span>
        <ChevronDown
          className={cn(
            "h-5 w-5 shrink-0 text-white/50 transition-transform duration-300",
            isOpen && "rotate-180"
          )}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={contentId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm leading-relaxed text-white/60 md:text-base">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
