import * as React from "react"
import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  icon: React.ReactNode
  eyebrow?: string
  title: string
  subtitle?: string
  align?: "center" | "left"
  className?: string
}

export function SectionHeading({
  icon,
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5]">
        {icon}
      </div>

      {eyebrow && (
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {eyebrow}
        </span>
      )}

      <h2 className="max-w-2xl text-3xl font-bold font-heading leading-tight tracking-tight text-foreground md:text-4xl">
        {title}
      </h2>

      {subtitle && (
        <p
          className={cn(
            "text-lg  leading-relaxed text-muted-foreground",
            align === "center" ? "max-w-xl" : "max-w-md"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
