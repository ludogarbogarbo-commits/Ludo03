"use client"

import { ArrowUpRight, Waves, Home, Sun, Trophy, ShieldCheck, Users, BedDouble, Bed, Bath } from "lucide-react"
import { SITE_CONFIG } from "@/lib/constants"
import { useLanguage } from "@/lib/language-context"
import { Reveal } from "./motion/reveal"
import { SectionHeading } from "./motion/section-heading"
import { cn } from "@/lib/utils"

export function StaysSectionClient() {
  const { t } = useLanguage()

  const highlights = [
    { titleKey: "poolJacuzzi", descKey: "poolDescription", img: "/images/jacuzzi.webp", Icon: Waves, span: "sm:col-span-2 lg:row-span-2" },
    { titleKey: "twoLevelApartment", descKey: "apartmentDescription", img: "/images/thumbs/interiors.webp", Icon: Home, span: "" },
    { titleKey: "balconyPorch", descKey: "porchDescription", img: "/images/thumbs/porch.webp", Icon: Sun, span: "" },
    { titleKey: "sportsTitle", descKey: "sportsDescription", img: "/images/thumbs/football.webp", Icon: Trophy, span: "" },
    { titleKey: "privacyTitle", descKey: "privacyDescription", img: "/images/thumbs/giardino-palme.webp", Icon: ShieldCheck, span: "" },
  ]

  return (
    <section id="stay" className="py-24 sm:py-36 bg-secondary/60">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={t("staysEyebrow")} title={t("staysTitle")} description={t("staysDescription")} />
          <Reveal delay={200} className="shrink-0">
            <a
              href={SITE_CONFIG.vikeyBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-14 items-center gap-2 rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground transition-all hover:gap-3 hover:bg-primary/90"
            >
              {t("checkAvailability")}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </a>
          </Reveal>
        </div>

        {/* Key facts */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { Icon: Users, value: SITE_CONFIG.facts.guests, label: t("guestsLabel") },
            { Icon: BedDouble, value: SITE_CONFIG.facts.bedrooms, label: t("bedroomsLabel") },
            { Icon: Bed, value: SITE_CONFIG.facts.beds, label: t("bedsLabel") },
            { Icon: Bath, value: SITE_CONFIG.facts.bathrooms, label: t("bathroomLabel") },
          ].map(({ Icon, value, label }, i) => (
            <Reveal key={label} delay={i * 70}>
              <div className="flex items-center gap-4 rounded-2xl bg-background p-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="leading-tight">
                  <span className="block font-serif text-3xl font-light text-foreground">{value}</span>
                  <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">{label}</span>
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid auto-rows-[18rem] grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[16rem] lg:grid-cols-4">
          {highlights.map(({ titleKey, descKey, img, Icon, span }, index) => (
            <Reveal key={titleKey} delay={index * 90} className={cn("h-full", span)}>
              <article className="group relative h-full overflow-hidden rounded-3xl bg-muted">
                <img
                  src={img}
                  alt={t(titleKey as any)}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent transition-opacity duration-500 group-hover:from-black/85" />
                <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <h3 className={cn("font-light leading-tight", index === 0 ? "text-3xl sm:text-4xl" : "text-2xl")}>
                    {t(titleKey as any)}
                  </h3>
                  <p className="mt-2 max-h-0 overflow-hidden text-sm text-white/80 opacity-0 transition-all duration-500 group-hover:max-h-20 group-hover:opacity-100 max-lg:max-h-20 max-lg:opacity-100">
                    {t(descKey as any)}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <p className="text-sm text-muted-foreground">{t("staysNote")}</p>
        </Reveal>
      </div>
    </section>
  )
}
