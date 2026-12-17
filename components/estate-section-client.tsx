"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"
import { Reveal } from "./motion/reveal"
import { SectionHeading } from "./motion/section-heading"
import { CountUp } from "./motion/count-up"

export function EstateSectionClient() {
  const { t } = useLanguage()

  const stats = [
    { value: 2, suffix: "+", label: t("hectares") },
    { value: 100, suffix: "%", label: t("green") },
    { value: 360, suffix: "°", label: t("countrysideViews") },
    { value: 1, suffix: "", label: t("exclusiveBooking") },
  ]

  return (
    <section id="estate" className="relative py-24 sm:py-36 bg-background">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-7"
            eyebrow={t("estateEyebrow")}
            title={t("estateTitle")}
          />
          <Reveal delay={200} className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-muted-foreground text-pretty">{t("estateDescription")}</p>
          </Reveal>
        </div>

        <Reveal delay={100} className="mt-14">
          <div className="group relative aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9] overflow-hidden rounded-[2rem]">
            <Image
              src="/images/drone-20villa.jpg"
              alt="Aerial view of Villa Maria Pia estate with pool, gardens and Mediterranean architecture"
              fill
              sizes="100vw"
              className="object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* Stats overlaid on the image (desktop) */}
            <div className="absolute inset-x-0 bottom-0 hidden md:grid grid-cols-4 divide-x divide-white/20 border-t border-white/20 bg-black/20 backdrop-blur-md text-white">
              {stats.map((s) => (
                <div key={s.label} className="px-8 py-6">
                  <p className="font-serif text-5xl font-light">
                    <CountUp to={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/70">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Stats (mobile) */}
        <div className="mt-8 grid grid-cols-2 gap-3 md:hidden">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="rounded-2xl bg-secondary p-5">
              <p className="font-serif text-4xl font-light text-primary">
                <CountUp to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.15em] text-muted-foreground">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
