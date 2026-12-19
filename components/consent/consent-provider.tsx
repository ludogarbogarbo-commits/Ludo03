"use client"

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react"
import { clearAnalyticsCookies, readConsent, writeConsent, type ConsentState } from "@/lib/consent"

type ConsentContextType = {
  /** undefined = non ancora letto (primo render), null = l'utente non ha ancora scelto */
  consent: ConsentState | null | undefined
  setAnalyticsConsent: (analytics: boolean) => void
  preferencesOpen: boolean
  openPreferences: () => void
  closePreferences: () => void
}

const ConsentContext = createContext<ConsentContextType | undefined>(undefined)

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<ConsentState | null | undefined>(undefined)
  const [preferencesOpen, setPreferencesOpen] = useState(false)

  useEffect(() => {
    setConsent(readConsent())
  }, [])

  const setAnalyticsConsent = useCallback(
    (analytics: boolean) => {
      const hadAnalytics = consent?.analytics === true
      setConsent(writeConsent(analytics))
      setPreferencesOpen(false)
      if (hadAnalytics && !analytics) {
        // Revoca: cancella i cookie e ricarica per scaricare gli script già attivi.
        try {
          window.gtag?.("consent", "update", { analytics_storage: "denied" })
          window.clarity?.("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" })
        } catch {}
        clearAnalyticsCookies()
        window.location.reload()
      }
    },
    [consent],
  )

  return (
    <ConsentContext.Provider
      value={{
        consent,
        setAnalyticsConsent,
        preferencesOpen,
        openPreferences: () => setPreferencesOpen(true),
        closePreferences: () => setPreferencesOpen(false),
      }}
    >
      {children}
    </ConsentContext.Provider>
  )
}

export function useConsent() {
  const ctx = useContext(ConsentContext)
  if (!ctx) throw new Error("useConsent must be used within ConsentProvider")
  return ctx
}
