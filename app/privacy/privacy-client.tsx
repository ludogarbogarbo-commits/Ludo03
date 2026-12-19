"use client"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { legalTranslations } from "@/lib/legal-translations"
import { LEGAL_CONFIG } from "@/lib/legal-config"
import { useConsent } from "@/components/consent/consent-provider"

export function PrivacyPolicyClient() {
  const { language, setLanguage } = useLanguage()
  const { openPreferences } = useConsent()
  const l = legalTranslations[language]

  const controller = [
    LEGAL_CONFIG.controllerName,
    LEGAL_CONFIG.controllerAddress,
    LEGAL_CONFIG.vatNumber && (language === "it" ? `P.IVA ${LEGAL_CONFIG.vatNumber}` : `VAT ${LEGAL_CONFIG.vatNumber}`),
    `Email: ${LEGAL_CONFIG.privacyEmail}`,
  ]
    .filter(Boolean)
    .join(" · ")

  const fill = (text: string) =>
    text.replace("{controller}", controller).replace("{email}", LEGAL_CONFIG.privacyEmail)

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-20">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            {l.backToSite}
          </Link>
          <div className="flex gap-1 rounded-full border border-border p-1 text-xs">
            {(["it", "en"] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguage(lang)}
                aria-pressed={language === lang}
                className={`rounded-full px-3 py-1 uppercase ${language === lang ? "bg-foreground text-background" : "text-muted-foreground"}`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        <h1 className="mt-10 font-serif text-4xl sm:text-5xl">{l.policyTitle}</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {l.policyLastUpdated}: {LEGAL_CONFIG.lastUpdated}
        </p>

        <div className="mt-10 space-y-10">
          {l.sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-serif text-2xl">{section.title}</h2>
              {section.paragraphs.map((p, i) => (
                <p key={i} className="mt-3 leading-relaxed text-muted-foreground">
                  {fill(p)}
                </p>
              ))}
              {section.cookies && (
                <div className="mt-4 overflow-x-auto rounded-xl border border-border">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-muted/50">
                      <tr>
                        {l.cookieTableHeaders.map((h) => (
                          <th key={h} className="px-4 py-3 font-medium">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.cookies.map((c) => (
                        <tr key={c.name} className="border-t border-border align-top">
                          <td className="px-4 py-3 font-mono text-xs">{c.name}</td>
                          <td className="px-4 py-3">{c.provider}</td>
                          <td className="px-4 py-3 text-muted-foreground">{c.purpose}</td>
                          <td className="px-4 py-3 whitespace-nowrap">{c.duration}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </div>

        <button
          type="button"
          onClick={openPreferences}
          className="mt-12 rounded-full border border-border px-6 py-3 text-sm transition-colors hover:bg-muted"
        >
          {l.footerCookiePrefs}
        </button>
      </div>
    </main>
  )
}
