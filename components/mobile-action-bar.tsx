"use client"

import { useEffect, useState } from "react"
import { CalendarCheck, Phone, MessageCircle } from "lucide-react"
import { SITE_CONFIG } from "@/lib/constants"
import { useLanguage } from "@/lib/language-context"

/** Phone-only bottom bar with the three actions that turn a visit into a booking. */
export function MobileActionBar() {
  const { t } = useLanguage()
  const [visible, setVisible] = useState(false)
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsapp.replace(/[^\d]/g, "")}`

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.5)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <nav
      aria-label="Quick actions"
      className={`fixed inset-x-3 bottom-3 z-30 grid grid-cols-3 gap-1 rounded-full bg-foreground/90 p-1.5 text-white shadow-2xl shadow-black/30 backdrop-blur-xl transition-all duration-500 md:hidden pb-[max(0.375rem,env(safe-area-inset-bottom))] ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"
      }`}
    >
      <a
        href={SITE_CONFIG.vikeyBookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-12 items-center justify-center gap-2 rounded-full bg-white text-sm font-medium text-foreground"
      >
        <CalendarCheck className="h-4 w-4" />
        {t("bookShort")}
      </a>
      <a href={`tel:${SITE_CONFIG.phone}`} className="flex h-12 items-center justify-center gap-2 rounded-full text-sm font-medium">
        <Phone className="h-4 w-4" />
        {t("callShort")}
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-12 items-center justify-center gap-2 rounded-full text-sm font-medium text-[#25D366]"
      >
        <MessageCircle className="h-4 w-4" />
        WhatsApp
      </a>
    </nav>
  )
}
