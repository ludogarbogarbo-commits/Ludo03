"use client"

import { SITE_CONFIG } from "@/lib/constants"
import {
  Home,
  Trees,
  ChefHat,
  Snowflake,
  BedDouble,
  Wifi,
  Tv,
  WashingMachine,
  Sofa,
  Waves,
  Bath,
  Flower2,
  Goal,
  Volleyball,
  Umbrella,
  Car,
  UtensilsCrossed,
  Sparkles,
  type LucideIcon,
} from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { Reveal } from "./motion/reveal"
import { SectionHeading } from "./motion/section-heading"

const ICONS: Record<string, LucideIcon> = {
  fullyEquippedKitchen: ChefHat,
  airConditioning: Snowflake,
  premiumLinens: BedDouble,
  highSpeedWiFi: Wifi,
  smartTVStreaming: Tv,
  washerDryer: WashingMachine,
  elegantFurnishings: Sofa,
  privateSwimmingPool: Waves,
  heatedJacuzzi: Bath,
  manicuredGardens: Flower2,
  footballField: Goal,
  volleyballCourt: Volleyball,
  shadedPorch: Umbrella,
  privateParking: Car,
  outdoorDiningArea: UtensilsCrossed,
}

export function AmenitiesSectionClient() {
  const { t } = useLanguage()

  const groups = [
    { title: t("inside"), Icon: Home, items: SITE_CONFIG.amenitiesInside },
    { title: t("outside"), Icon: Trees, items: SITE_CONFIG.amenitiesOutside },
  ]

  return (
    <section id="amenities" className="py-24 sm:py-36 bg-secondary/60">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={t("amenitiesEyebrow")} title={t("amenitiesTitle")} />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {groups.map(({ title, Icon, items }, g) => (
            <Reveal key={title} delay={g * 120}>
              <div className="h-full rounded-[2rem] bg-background p-6 sm:p-10">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-3xl font-light text-foreground">{title}</h3>
                </div>
                <ul className="mt-8 grid gap-2 sm:grid-cols-2">
                  {items.map((amenity) => {
                    const ItemIcon = ICONS[amenity] ?? Sparkles
                    return (
                      <li
                        key={amenity}
                        className="group flex items-center gap-3 rounded-xl p-3 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-white">
                          <ItemIcon className="h-4 w-4" />
                        </span>
                        {t(amenity as any)}
                      </li>
                    )
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
