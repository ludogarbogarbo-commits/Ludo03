"use client"

import { MapPin, ArrowUpRight } from "lucide-react"
import { SITE_CONFIG } from "@/lib/constants"
import { useLanguage } from "@/lib/language-context"
import { Reveal } from "./motion/reveal"
import { SectionHeading } from "./motion/section-heading"

export function LocationSectionClient() {
  const { t } = useLanguage()

  return (
    <section id="location" className="py-24 sm:py-36 bg-background">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={t("locationEyebrow")} title={t("locationTitle")} description={t("locationDescription")} />
            <Reveal delay={240}>
              <p className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-accent" />
                {t("locationNote")}
              </p>
            </Reveal>
          </div>

          <Reveal delay={120} className="lg:col-span-7">
            <a
              href={SITE_CONFIG.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-[4/3] overflow-hidden rounded-[2rem]"
            >
              <img
                src="/map-location.webp"
                alt="Villa Maria Pia Location"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl bg-white/90 p-4 backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-auto sm:gap-6">
                <p className="font-medium text-foreground">{t("openOnGoogleMaps")}</p>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
