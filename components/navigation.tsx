"use client"

import { useState, useEffect } from "react"
import { Menu, X, ArrowUpRight } from "lucide-react"
import { SITE_CONFIG } from "@/lib/constants"
import { useLanguage } from "@/lib/language-context"
import { cn } from "@/lib/utils"

const PRIMARY_LINKS = ["#estate", "#stay", "#events", "#gallery", "#location", "#faq"]

function LanguageToggle({ dark }: { dark: boolean }) {
  const { language, setLanguage } = useLanguage()
  return (
    <div
      className={cn(
        "relative flex h-9 items-center rounded-full p-1 text-xs font-medium",
        dark ? "bg-foreground/5" : "bg-white/15 backdrop-blur",
      )}
      role="group"
      aria-label="Language"
    >
      <span
        className={cn(
          "absolute top-1 bottom-1 w-8 rounded-full transition-transform duration-300 ease-out",
          dark ? "bg-primary" : "bg-white",
          language === "it" && "translate-x-8",
        )}
        aria-hidden="true"
      />
      {(["en", "it"] as const).map((lang) => (
        <button
          key={lang}
          onClick={() => setLanguage(lang)}
          aria-pressed={language === lang}
          className={cn(
            "relative z-10 w-8 uppercase transition-colors",
            language === lang
              ? dark
                ? "text-primary-foreground"
                : "text-foreground"
              : dark
                ? "text-foreground/60"
                : "text-white/80",
          )}
        >
          {lang}
        </button>
      ))}
    </div>
  )
}

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [active, setActive] = useState<string>("")
  const { t } = useLanguage()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Highlight the section currently in view
  useEffect(() => {
    const sections = SITE_CONFIG.navItems
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => !!el)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  // Lock scroll while the full-screen menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : ""
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsMenuOpen(false)
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [isMenuOpen])

  const solid = isScrolled && !isMenuOpen
  const primaryItems = SITE_CONFIG.navItems.filter((item) => PRIMARY_LINKS.includes(item.href))

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <nav
          className={cn(
            "mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between rounded-full pl-5 pr-2 transition-all duration-500",
            solid
              ? "bg-background/75 shadow-lg shadow-black/5 ring-1 ring-black/5 backdrop-blur-xl"
              : "bg-transparent",
          )}
        >
          <a
            href="#"
            className={cn(
              "font-serif text-xl sm:text-2xl font-medium tracking-tight transition-colors",
              solid ? "text-foreground" : "text-white",
            )}
          >
            Villa Maria Pia
          </a>

          {/* Desktop links */}
          <div className="hidden xl:flex items-center gap-1">
            {primaryItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm transition-colors",
                  solid ? "text-foreground/70 hover:text-foreground" : "text-white/80 hover:text-white",
                  active === item.href && (solid ? "text-foreground bg-foreground/5" : "text-white bg-white/10"),
                )}
              >
                {t(item.label.toLowerCase() as any)}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <LanguageToggle dark={solid} />
            <a
              href={SITE_CONFIG.vikeyBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "hidden md:inline-flex h-10 items-center gap-1.5 rounded-full px-5 text-sm font-medium transition-all hover:gap-2.5",
                solid ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-white text-foreground hover:bg-white/90",
              )}
            >
              {t("bookYourStay")}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              onClick={() => setIsMenuOpen((o) => !o)}
              aria-label={isMenuOpen ? t("close") : t("menu")}
              aria-expanded={isMenuOpen}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full transition-colors",
                isMenuOpen
                  ? "bg-white text-foreground"
                  : solid
                    ? "bg-foreground/5 text-foreground hover:bg-foreground/10"
                    : "bg-white/15 text-white backdrop-blur hover:bg-white/25",
              )}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Full-screen menu (all sections) */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-primary text-primary-foreground transition-[clip-path] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isMenuOpen ? "[clip-path:circle(150%_at_100%_0%)]" : "pointer-events-none [clip-path:circle(0%_at_100%_0%)]",
        )}
        aria-hidden={!isMenuOpen}
      >
        <div className="mx-auto flex h-full max-w-7xl flex-col justify-between px-6 pb-10 pt-28 sm:px-10">
          <ul className="grid gap-x-12 gap-y-1 sm:grid-cols-2">
            {SITE_CONFIG.navItems.map((item, i) => (
              <li
                key={item.href}
                className={cn(
                  "transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
                )}
                style={{ transitionDelay: isMenuOpen ? `${150 + i * 45}ms` : "0ms" }}
              >
                <a
                  href={item.href}
                  tabIndex={isMenuOpen ? 0 : -1}
                  onClick={() => setIsMenuOpen(false)}
                  className="group flex items-baseline gap-4 py-1.5 font-serif text-4xl sm:text-5xl lg:text-6xl font-light"
                >
                  <span className="font-sans text-xs text-primary-foreground/40 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="transition-all duration-300 group-hover:translate-x-2 group-hover:text-accent">
                    {t(item.label.toLowerCase() as any)}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div
            className={cn(
              "flex flex-col gap-3 sm:flex-row transition-all duration-700",
              isMenuOpen ? "opacity-100 delay-500" : "opacity-0",
            )}
          >
            <a
              href={SITE_CONFIG.vikeyBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isMenuOpen ? 0 : -1}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary-foreground px-7 text-sm font-medium text-primary"
            >
              {t("bookYourStay")} <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#events"
              tabIndex={isMenuOpen ? 0 : -1}
              onClick={() => setIsMenuOpen(false)}
              className="inline-flex h-12 items-center justify-center rounded-full border border-primary-foreground/30 px-7 text-sm font-medium"
            >
              {t("planAnEvent")}
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
