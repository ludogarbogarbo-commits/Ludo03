// Invio di eventi personalizzati agli strumenti di analisi.
// Se l'utente non ha dato il consenso, gtag/clarity non sono caricati e l'evento viene ignorato.

type Params = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    dataLayer?: unknown[]
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] }
  }
}

export function trackEvent(name: string, params: Params = {}) {
  if (typeof window === "undefined") return
  try {
    window.gtag?.("event", name, params)
  } catch {}
  try {
    window.clarity?.("event", name)
  } catch {}
}
