"use client"

import { ArrowUp } from "lucide-react"
import { SITE_CONFIG } from "@/lib/constants"
import { useLanguage } from "@/lib/language-context"
import Link from "next/link"
import { legalTranslations } from "@/lib/legal-translations"
import { useConsent } from "@/components/consent/consent-provider"

export function FooterClient() {
  const { t, language } = useLanguage()
  const { openPreferences } = useConsent()
  const l = legalTranslations[language]

  return (
    <footer className="overflow-hidden bg-foreground text-white">
      <div className="mx-auto max-w-7xl px-5 pt-16 sm:px-8">
        <div className="flex flex-col gap-8 border-t border-white/10 pt-10 md:flex-row md:items-start md:justify-between">
          <nav className="flex flex-wrap gap-x-6 gap-y-3">
            {SITE_CONFIG.navItems.map((item) => (
              <a key={item.href} href={item.href} className="text-sm text-white/60 transition-colors hover:text-white">
                {t(item.label.toLowerCase() as any)}
              </a>
            ))}
          </nav>
          <a
            href="#"
            className="group inline-flex items-center gap-2 self-start rounded-full border border-white/20 px-5 py-2.5 text-sm text-white/80 transition-colors hover:bg-white hover:text-foreground"
          >
            {t("backToTop")}
            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>

        <p
          aria-hidden="true"
          className="mt-12 select-none whitespace-nowrap font-serif text-[16vw] font-light leading-[0.8] tracking-tighter text-white/10"
        >
          Villa Maria Pia
        </p>

        <div className="flex flex-col gap-2 py-8 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.propertyName}. {t("allRightsReserved")}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy" className="hover:text-white transition-colors">
              {l.footerPrivacy}
            </Link>
            <button type="button" onClick={openPreferences} className="hover:text-white transition-colors">
              {l.footerCookiePrefs}
            </button>
            <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white transition-colors">
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
