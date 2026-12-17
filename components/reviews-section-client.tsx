"use client"

import { Star, Quote } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { SectionHeading } from "./motion/section-heading"
import { Reveal } from "./motion/reveal"

export function ReviewsSectionClient() {
  const { t } = useLanguage()

  const reviews = [
    { nameKey: "reviewMarcoName", textKey: "reviewMarcoText", rating: 5 },
    { nameKey: "reviewSophieName", textKey: "reviewSophieText", rating: 5 },
    { nameKey: "reviewFilippoName", textKey: "reviewFilippoText", rating: 5 },
    { nameKey: "reviewCatherineName", textKey: "reviewCatherineText", rating: 5 },
  ]

  return (
    <section id="reviews" className="overflow-hidden py-24 sm:py-36 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={t("reviewsEyebrow")}
          title={t("reviewsTitle")}
          description={t("reviewsSubtitle")}
          tone="light"
        />
      </div>

      {/* Auto-scrolling testimonials (pause on hover) */}
      <Reveal delay={150} className="marquee fade-x mt-14">
        <div className="marquee-track gap-5 pl-5" style={{ ["--marquee-duration" as string]: "50s" }}>
          {[...reviews, ...reviews].map((review, index) => (
            <figure
              key={index}
              className="relative w-[20rem] sm:w-[26rem] shrink-0 rounded-[2rem] border border-white/10 bg-white/[0.06] p-7 sm:p-8 backdrop-blur"
            >
              <Quote className="absolute right-6 top-6 h-10 w-10 text-accent/40" />
              <div className="flex gap-1">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <blockquote className="mt-5 font-serif text-xl sm:text-2xl font-light leading-snug text-white/90">
                {`"${t(review.textKey as any)}"`}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 text-sm text-white/70">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent font-medium text-white">
                  {t(review.nameKey as any).charAt(0)}
                </span>
                {t(review.nameKey as any)}
              </figcaption>
            </figure>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
