"use client"

import type { ReactNode } from "react"
import { Reveal } from "./reveal"
import { cn } from "@/lib/utils"

type SectionHeadingProps = {
  eyebrow: string
  title: string
  description?: ReactNode
  align?: "left" | "center"
  tone?: "light" | "dark"
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className,
}: SectionHeadingProps) {
  const center = align === "center"
  return (
    <div className={cn(center ? "mx-auto max-w-3xl text-center" : "max-w-3xl", className)}>
      <Reveal>
        <p
          className={cn(
            "inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em]",
            tone === "dark" ? "text-accent" : "text-accent",
          )}
        >
          <span className="h-px w-8 bg-current" />
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={80}>
        <h2
          className={cn(
            "mt-5 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light leading-[0.95] tracking-tight text-balance",
            tone === "dark" ? "text-foreground" : "text-white",
          )}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={160}>
          <p
            className={cn(
              "mt-6 text-base sm:text-lg leading-relaxed text-pretty",
              tone === "dark" ? "text-muted-foreground" : "text-white/75",
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}
