// Gestione del consenso cookie (GDPR + Linee guida Garante Privacy 10/06/2021).
// La scelta viene salvata in un cookie tecnico di prima parte per 6 mesi:
// il Garante chiede di non riproporre il banner prima di 6 mesi se l'utente ha già scelto.

export const CONSENT_COOKIE = "vmp_consent"
export const CONSENT_VERSION = 1
export const CONSENT_MAX_AGE_DAYS = 180

export type ConsentState = {
  v: number
  analytics: boolean
  ts: string
}

export function readConsent(): ConsentState | null {
  if (typeof document === "undefined") return null
  const match = document.cookie.split("; ").find((c) => c.startsWith(`${CONSENT_COOKIE}=`))
  if (!match) return null
  try {
    const parsed = JSON.parse(decodeURIComponent(match.split("=").slice(1).join("=")))
    if (parsed?.v !== CONSENT_VERSION) return null
    return { v: parsed.v, analytics: parsed.analytics === true, ts: String(parsed.ts) }
  } catch {
    return null
  }
}

export function writeConsent(analytics: boolean): ConsentState {
  const state: ConsentState = { v: CONSENT_VERSION, analytics, ts: new Date().toISOString() }
  const maxAge = CONSENT_MAX_AGE_DAYS * 24 * 60 * 60
  const secure = typeof location !== "undefined" && location.protocol === "https:" ? "; Secure" : ""
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(state))}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure}`
  return state
}

// Rimuove i cookie statistici (Google Analytics, Microsoft Clarity) quando il consenso viene revocato.
export function clearAnalyticsCookies() {
  if (typeof document === "undefined") return
  const names = document.cookie.split("; ").map((c) => c.split("=")[0])
  const targets = names.filter((n) => /^(_ga|_gid|_gat|_clck|_clsk|CLID|ANONCHK|MR|MUID|SM)/.test(n))
  const host = location.hostname
  const domains = ["", host, `.${host}`, `.${host.replace(/^www\./, "")}`]
  for (const name of targets) {
    for (const d of domains) {
      document.cookie = `${name}=; Max-Age=0; Path=/${d ? `; Domain=${d}` : ""}`
    }
  }
  try {
    for (const key of Object.keys(localStorage)) {
      if (/^(_cl|clarity)/i.test(key)) localStorage.removeItem(key)
    }
  } catch {}
}
