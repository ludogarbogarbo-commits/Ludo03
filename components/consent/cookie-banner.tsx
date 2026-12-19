"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useLanguage } from "@/lib/language-context"
import { legalTranslations } from "@/lib/legal-translations"
import { useConsent } from "./consent-provider"

export function CookieBanner() {
  const { language } = useLanguage()
  const l = legalTranslations[language]
  const { consent, setAnalyticsConsent, preferencesOpen, openPreferences, closePreferences } = useConsent()
  const [analyticsToggle, setAnalyticsToggle] = useState(false)

  useEffect(() => {
    if (preferencesOpen) setAnalyticsToggle(consent?.analytics === true)
  }, [preferencesOpen, consent])

  const showBanner = consent === null && !preferencesOpen

  return (
    <>
      {showBanner && (
        <div
          role="dialog"
          aria-live="polite"
          aria-labelledby="cookie-banner-title"
          className="fixed inset-x-3 bottom-3 z-[60] sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-md"
        >
          <div className="relative rounded-2xl border border-border bg-background p-6 text-foreground shadow-2xl">
            <button
              type="button"
              onClick={() => setAnalyticsConsent(false)}
              aria-label={l.close}
              title={l.close}
              className="absolute right-3 top-3 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
            <h2 id="cookie-banner-title" className="pr-8 font-serif text-2xl">
              {l.bannerTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {l.bannerText}{" "}
              <Link href="/privacy" className="underline underline-offset-2 hover:text-foreground">
                {l.bannerPolicyLink}
              </Link>
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <Button variant="outline" className="rounded-full" onClick={() => setAnalyticsConsent(false)}>
                {l.rejectAll}
              </Button>
              <Button variant="outline" className="rounded-full" onClick={() => setAnalyticsConsent(true)}>
                {l.acceptAll}
              </Button>
              <Button variant="ghost" className="col-span-2 rounded-full" onClick={openPreferences}>
                {l.customize}
              </Button>
            </div>
          </div>
        </div>
      )}

      <Dialog open={preferencesOpen} onOpenChange={(open) => (open ? openPreferences() : closePreferences())}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl font-normal">{l.prefsTitle}</DialogTitle>
            <DialogDescription>{l.prefsIntro}</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="rounded-xl border border-border p-4">
              <div className="flex items-center justify-between gap-4">
                <p className="font-medium">{l.necessaryTitle}</p>
                <span className="text-xs text-muted-foreground">{l.alwaysActive}</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{l.necessaryDesc}</p>
            </div>
            <div className="rounded-xl border border-border p-4">
              <div className="flex items-center justify-between gap-4">
                <label htmlFor="consent-analytics" className="font-medium">
                  {l.analyticsTitle}
                </label>
                <Switch id="consent-analytics" checked={analyticsToggle} onCheckedChange={setAnalyticsToggle} />
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{l.analyticsDesc}</p>
            </div>
          </div>

          <DialogFooter className="gap-2 sm:justify-between">
            <Button variant="outline" className="rounded-full" onClick={() => setAnalyticsConsent(false)}>
              {l.rejectAll}
            </Button>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button variant="outline" className="rounded-full" onClick={() => setAnalyticsConsent(analyticsToggle)}>
                {l.savePreferences}
              </Button>
              <Button variant="outline" className="rounded-full" onClick={() => setAnalyticsConsent(true)}>
                {l.acceptAll}
              </Button>
            </div>
          </DialogFooter>
          <Link href="/privacy" onClick={closePreferences} className="text-center text-xs text-muted-foreground underline underline-offset-2">
            {l.bannerPolicyLink}
          </Link>
        </DialogContent>
      </Dialog>
    </>
  )
}
