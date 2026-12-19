"use client"

import { useEffect, useState } from "react"
import { MessageCircle } from "lucide-react"
import { SITE_CONFIG } from "@/lib/constants"
import { useLanguage } from "@/lib/language-context"

/** Floating WhatsApp button that appears after the hero. */
export function WhatsAppFab() {
  const { t } = useLanguage()
  const [visible, setVisible] = useState(false)
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsapp.replace(/[^\d]/g, "")}`

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("messageViaWhatsApp")}
      className={`group fixed bottom-5 right-5 z-30 hidden md:flex items-center gap-2 rounded-full bg-[#25D366] p-4 text-white shadow-xl shadow-black/20 transition-all duration-500 hover:scale-105 hover:pr-5 sm:bottom-8 sm:right-8 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.5s]" />
      <MessageCircle className="h-6 w-6" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium transition-all duration-500 group-hover:max-w-[12rem]">
        WhatsApp
      </span>
    </a>
  )
}
