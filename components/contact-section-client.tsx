"use client"

import { SITE_CONFIG } from "@/lib/constants"
import { Phone, Mail, MessageCircle, ArrowUpRight } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { Reveal } from "./motion/reveal"

export function ContactSectionClient() {
  const { t } = useLanguage()

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsapp.replace(/[^\d]/g, "")}`

  return (
    <section id="contact" className="relative overflow-hidden bg-foreground text-white grain">
      <img
        src="/images/garden.webp"
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/70 to-foreground/40" />

      <div className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-40">
        <Reveal>
          <p className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-accent">
            <span className="h-px w-8 bg-current" />
            {t("contactEyebrow")}
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-5 text-6xl sm:text-8xl lg:text-[9rem] font-light leading-[0.85] tracking-tight">
            {t("getInTouch")}
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-8 max-w-xl text-lg text-white/75">{t("contactSubtitle")}</p>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          <Reveal delay={200}>
            <div className="h-full rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-md">
              <Phone className="h-5 w-5 text-accent" />
              <p className="mt-4 text-xs uppercase tracking-[0.15em] text-white/50">{t("callUs")}</p>
              <a href={`tel:${SITE_CONFIG.phone}`} className="mt-1 block text-lg hover:text-accent transition-colors">
                {SITE_CONFIG.phone}
              </a>
              <p className="mt-1 text-xs text-white/50">
                {t("orLabel")}{" "}
                <a href={`tel:${SITE_CONFIG.phone2}`} className="hover:text-accent transition-colors">
                  {SITE_CONFIG.phone2}
                </a>
              </p>
            </div>
          </Reveal>

          <Reveal delay={280}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-3xl border border-[#25D366]/30 bg-[#25D366]/10 p-6 backdrop-blur-md transition-colors hover:bg-[#25D366]/20"
            >
              <MessageCircle className="h-5 w-5 text-[#25D366]" />
              <p className="mt-4 text-xs uppercase tracking-[0.15em] text-white/50">{t("contactViaWhatsApp")}</p>
              <span className="mt-1 flex items-center justify-between text-lg font-medium text-[#25D366]">
                WhatsApp
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" />
              </span>
            </a>
          </Reveal>

          <Reveal delay={360}>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-md transition-colors hover:bg-white/10"
            >
              <Mail className="h-5 w-5 text-accent" />
              <p className="mt-4 text-xs uppercase tracking-[0.15em] text-white/50">{t("emailUs")}</p>
              <span className="mt-1 flex items-center justify-between gap-3 text-lg break-all">
                {SITE_CONFIG.email}
                <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:rotate-45" />
              </span>
            </a>
          </Reveal>
        </div>

        <Reveal delay={420} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href={SITE_CONFIG.vikeyBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-white px-8 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-white"
          >
            {t("bookYourStay")}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
          </a>
          <a
            href="#events"
            className="inline-flex h-14 items-center justify-center rounded-full border border-white/30 px-8 text-sm font-medium transition-colors hover:bg-white/10"
          >
            {t("planAnEvent")}
          </a>
        </Reveal>
      </div>
    </section>
  )
}
