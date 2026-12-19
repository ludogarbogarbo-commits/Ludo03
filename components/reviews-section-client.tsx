"use client"

import { Star, ArrowUpRight, Award, Check } from "lucide-react"
import { SITE_CONFIG } from "@/lib/constants"
import { useLanguage } from "@/lib/language-context"
import { SectionHeading } from "./motion/section-heading"
import { Reveal } from "./motion/reveal"

type Platform = {
  name: string
  url: string
  score: number
  max: number
  count: number
  badge?: string
  scoreLabel?: string
  note?: string
  categories: readonly { key: string; value: number }[]
  cta: string
}

export function ReviewsSectionClient() {
  const { t, language } = useLanguage()
  const { google, airbnb, booking } = SITE_CONFIG.ratings
  const format = (value: number) =>
    value.toLocaleString(language === "it" ? "it-IT" : "en-GB", { minimumFractionDigits: 1, maximumFractionDigits: 2 })

  const platforms: Platform[] = [
    {
      name: "Airbnb",
      url: airbnb.url,
      score: airbnb.score,
      max: 5,
      count: airbnb.count,
      badge: airbnb.superhost ? t("superhost") : undefined,
      note: `${airbnb.fiveStarShare}% ${t("fiveStarShare")}`,
      categories: airbnb.categories,
      cta: t("readOnAirbnb"),
    },
    {
      name: "Booking.com",
      url: booking.url,
      score: booking.score,
      max: 10,
      count: booking.count,
      scoreLabel: t("bookingScoreLabel"),
      categories: booking.categories,
      cta: t("readOnBooking"),
    },
  ]

  const loved = ["guestsLove1", "guestsLove2", "guestsLove3", "guestsLove4", "guestsLove5", "guestsLove6"]

  return (
    <section id="reviews" className="py-24 sm:py-36 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={t("reviewsEyebrow")}
          title={t("reviewsTitle")}
          description={t("reviewsSubtitle")}
          tone="light"
        />

        {/* Google: one overall score, no category breakdown */}
        <Reveal className="mt-14">
          <article className="flex flex-col gap-6 rounded-[2rem] border border-white/10 bg-white/[0.06] p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.15em] text-white/60">Google</p>
                <p className="mt-4 font-serif text-7xl sm:text-8xl font-light leading-none">
                  {format(google.score)}
                  <span className="ml-1 text-2xl text-white/50">/5</span>
                </p>
              </div>
              <div className="pb-2">
                <div className="mb-2 flex gap-1" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-sm text-white/70">
                  {google.count} {t("reviewsCountLabel")}
                </p>
              </div>
            </div>
            <a
              href={google.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm font-medium text-accent"
            >
              <span className="border-b border-accent/40 pb-0.5 transition-colors group-hover:border-accent">
                {t("readOnGoogle")}
              </span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </a>
          </article>
        </Reveal>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          {platforms.map((p, index) => (
            <Reveal key={p.name} delay={index * 120}>
              <article className="flex h-full flex-col rounded-[2rem] border border-white/10 bg-white/[0.06] p-7 sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm font-medium uppercase tracking-[0.15em] text-white/60">{p.name}</p>
                  {p.badge && (
                    <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-white">
                      <Award className="h-4 w-4" />
                      {p.badge}
                    </span>
                  )}
                  {p.scoreLabel && (
                    <span className="rounded-full border border-white/25 px-4 py-1.5 text-sm font-medium">{p.scoreLabel}</span>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-end gap-x-5 gap-y-3">
                  <p className="font-serif text-7xl sm:text-8xl font-light leading-none">
                    {format(p.score)}
                    <span className="ml-1 text-2xl text-white/50">/{p.max}</span>
                  </p>
                  <div className="pb-2">
                    {p.max === 5 && (
                      <div className="mb-2 flex gap-1" aria-hidden="true">
                        {[0, 1, 2, 3, 4].map((i) => (
                          <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                        ))}
                      </div>
                    )}
                    <p className="text-sm text-white/70">
                      {p.count} {t("reviewsCountLabel")}
                      {p.note ? ` · ${p.note}` : ""}
                    </p>
                  </div>
                </div>

                <ul className="mt-9 grid gap-x-10 gap-y-4 sm:grid-cols-2">
                  {p.categories.map((c) => (
                    <li key={c.key}>
                      <div className="flex items-baseline justify-between text-sm">
                        <span className="text-white/75">{t(c.key as any)}</span>
                        <span className="font-medium tabular-nums">{format(c.value)}</span>
                      </div>
                      <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full rounded-full bg-accent" style={{ width: `${(c.value / p.max) * 100}%` }} />
                      </div>
                    </li>
                  ))}
                </ul>

                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-auto inline-flex items-center gap-2 pt-9 text-sm font-medium text-accent"
                >
                  <span className="border-b border-accent/40 pb-0.5 transition-colors group-hover:border-accent">{p.cta}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          {/* Recurring themes in guest reviews */}
          <Reveal className="lg:col-span-7">
            <div className="h-full rounded-[2rem] border border-white/10 bg-white/[0.06] p-7 sm:p-10">
              <h3 className="text-3xl font-light">{t("guestsLoveTitle")}</h3>
              <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {loved.map((key) => (
                  <li key={key} className="flex items-start gap-3 text-white/85">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/25 text-accent">
                      <Check className="h-3 w-3" />
                    </span>
                    {t(key as any)}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Book direct */}
          <Reveal delay={120} className="lg:col-span-5">
            <div className="flex h-full flex-col rounded-[2rem] bg-background p-7 text-foreground sm:p-10">
              <h3 className="text-3xl font-light">{t("bookDirectTitle")}</h3>
              <p className="mt-3 text-muted-foreground">{t("bookDirectText")}</p>
              <a
                href={SITE_CONFIG.vikeyBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-auto inline-flex h-12 items-center justify-center gap-2 self-start rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 max-lg:mt-6"
              >
                {t("checkAvailability")}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
