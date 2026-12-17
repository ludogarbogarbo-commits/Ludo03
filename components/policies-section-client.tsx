"use client"

import { Ban, PartyPopper, Moon, Users, ShieldAlert, KeyRound } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { SectionHeading } from "./motion/section-heading"
import { Reveal } from "./motion/reveal"

export function PoliciesSectionClient() {
  const { t } = useLanguage()

  const policies = [
    { key: "noSmokingInside", Icon: Ban },
    { key: "noUnauthorizedParties", Icon: PartyPopper },
    { key: "quietHours", Icon: Moon },
    { key: "maxOccupancy", Icon: Users },
    { key: "guestResponsibility", Icon: ShieldAlert },
    { key: "accessAfterBooking", Icon: KeyRound },
  ]

  return (
    <section id="policies" className="py-24 sm:py-36 bg-secondary/60">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={t("policiesEyebrow")} title={t("policiesTitle")} />

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {policies.map(({ key, Icon }, index) => (
            <Reveal as="li" key={key} delay={index * 70}>
              <div className="group flex h-full items-start gap-4 rounded-2xl bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="pt-2.5 text-muted-foreground" dangerouslySetInnerHTML={{ __html: t(key as any) }} />
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
