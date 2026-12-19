"use client"

import { useEffect } from "react"
import { trackEvent } from "@/lib/analytics"

// Traccia automaticamente le azioni che contano per il business, senza toccare i singoli componenti:
// click su telefono, WhatsApp, email, prenotazione, "Organizza un evento", sezioni viste e avvio del modulo eventi.
function classifyLink(href: string): string | null {
  if (href.startsWith("tel:")) return "click_phone"
  if (href.startsWith("mailto:")) return "click_email"
  if (/wa\.me|whatsapp\.com/i.test(href)) return "click_whatsapp"
  if (/vikey\.it/i.test(href)) return "click_booking"
  if (href.endsWith("#events")) return "click_plan_event"
  return null
}

function placeOf(el: Element): string {
  if (el.closest("nav")) return "navigation"
  if (el.closest("footer")) return "footer"
  const section = el.closest("section[id]")
  if (section) return section.id
  return "other"
}

export function AutoTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a")
      if (!link) return
      const href = link.getAttribute("href") || ""
      const name = classifyLink(href)
      if (!name) return
      const location = placeOf(link)
      // intent: distingue chi vuole soggiornare (Vikey / appartamento) da chi vuole organizzare un evento.
      const intent =
        name === "click_booking" || location === "stay"
          ? "stay"
          : name === "click_plan_event" || location === "events"
            ? "event"
            : "general"
      const params: Record<string, string> = { location, intent }
      if (name === "click_phone") params.number = href.replace("tel:", "").replace(/\s+/g, "")
      trackEvent(name, params)
    }

    let formStarted = false
    const onFocus = (e: FocusEvent) => {
      if (formStarted) return
      const target = e.target as Element | null
      if (target?.closest?.("#events form")) {
        formStarted = true
        trackEvent("event_form_start")
      }
    }

    const seen = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).id
          if (entry.isIntersecting && !seen.has(id)) {
            seen.add(id)
            trackEvent("section_view", { section: id })
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.35 },
    )
    // Piccolo ritardo per dare tempo agli script di analisi di inizializzarsi.
    const timer = window.setTimeout(() => {
      document.querySelectorAll("section[id]").forEach((s) => observer.observe(s))
    }, 1500)

    document.addEventListener("click", onClick, true)
    document.addEventListener("focusin", onFocus, true)
    return () => {
      document.removeEventListener("click", onClick, true)
      document.removeEventListener("focusin", onFocus, true)
      window.clearTimeout(timer)
      observer.disconnect()
    }
  }, [])

  return null
}
