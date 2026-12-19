"use client"

import { Star, ArrowUpRight, Award, MessageCircleHeart } from "lucide-react"
import { SITE_CONFIG } from "@/lib/constants"
import { useLanguage } from "@/lib/language-context"
import { SectionHeading } from "./motion/section-heading"
import { Reveal } from "./motion/reveal"
import { CountUp } from "./motion/count-up"

function formatScore(value: number, language: string) {
  return value.toLocaleString(language === "it" ? "it-IT" : "en-GB", { minimumFractionDigits: 1, maximumFractionDigits: 2 })
}

export function ReviewsSectionClient() {
  const { t, language } = useLanguage()
  const airbnb = SITE_CONFIG.ratings.airbnb
  const booking = SITE_CONFIG.ratings.booking

  return (
    <section id="reviews" className="overflow-hidden py-24 sm:py-36 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={t("reviewsEyebrow")}
          title={t("reviewsTitle")}
          description={t("reviewsSubtitle")}
          tone="light"
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          {/* Airbnb score */}
          <Reveal className="lg:col-span-7">
            <div className="h-full rounded-[2rem] border border-white/10 bg-white/[0.06] p-7 sm:p-10 backdrop-blur">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm font-medium uppercase tracking-[0.15em] text-white/60">Airbnb</p>
                {airbnb.superhost && (
                  <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-white">
                    <Award className="h-4 w-4" />
                    {t("superhost")}
                  </span>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-3">
                <p className="font-serif text-7xl sm:text-8xl font-light leading-none">
                  {formatScore(airbnb.score, language)}
                </p>
                <div className="pb-2">
                  <div className="flex gap-1" aria-label={`${airbnb.score} / 5`}>
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="mt-2 text-sm text-white/70">
                    <CountUp to={airbnb.count} /> {t("reviewsCountLabel")} · {airbnb.fiveStarShare}% {t("fiveStarShare")}
                  </p>
                </div>
              </div>

              <ul className="mt-10 grid gap-x-10 gap-y-5 sm:grid-cols-2">
                {airbnb.categories.map((c, i) => (
                  <li key={c.key}>
                    <div className="flex items-baseline justify-between text-sm">
                      <span className="text-white/75">{t(c.key as any)}</span>
                      <span className="font-medium tabular-nums">{formatScore(c.value, language)}</span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                      <Reveal delay={i * 80} className="h-full">
                        <div className="h-full rounded-full bg-accent" style={{ width: `${(c.value / 5) * 100}%` }} />
                      </Reveal>
                    </div>
                  </li>
                ))}
              </ul>

              <a
                href={airbnb.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-white"
              >
                {t("readOnAirbnb")}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </a>
            </div>
          </Reveal>

          <div className="grid gap-5 lg:col-span-5">
            {/* Booking.com */}
            <Reveal delay={120}>
              <a
                href={booking.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-[2rem] border border-white/10 bg-white/[0.06] p-7 sm:p-8 backdrop-blur transition-colors hover:bg-white/10"
              >
                <p className="text-sm font-medium uppercase tracking-[0.15em] text-white/60">Booking.com</p>
                <h3 className="mt-4 text-3xl font-light">{t("bookingCardTitle")}</h3>
                <p className="mt-3 text-white/70">{t("bookingCardText")}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent">
                  {t("readOnBooking")}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                </span>
              </a>
            </Reveal>

            {/* Book direct */}
            <Reveal delay={200}>
              <div className="flex h-full flex-col rounded-[2rem] bg-accent p-7 sm:p-8 text-white">
                <MessageCircleHeart className="h-7 w-7" />
                <h3 className="mt-4 text-3xl font-light">{t("bookDirectTitle")}</h3>
                <p className="mt-3 text-white/90">{t("bookDirectText")}</p>
                <a
                  href={SITE_CONFIG.vikeyBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-6 inline-flex h-12 items-center justify-center gap-2 self-start rounded-full bg-white px-6 text-sm font-medium text-foreground transition-colors hover:bg-foreground hover:text-white"
                >
                  {t("checkAvailability")}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
