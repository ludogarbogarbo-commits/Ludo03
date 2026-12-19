"use client"

import { useEffect, useRef } from "react"
import { ArrowUpRight, ArrowDown, Star } from "lucide-react"
import { SITE_CONFIG } from "@/lib/constants"
import { useLanguage } from "@/lib/language-context"

export function HeroClient() {
  const { t, language } = useLanguage()
  const bg = useRef<HTMLDivElement>(null)

  // Gentle parallax on the background photo
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const y = Math.min(window.scrollY, window.innerHeight)
        if (bg.current) bg.current.style.transform = `translate3d(0, ${y * 0.35}px, 0)`
      })
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  const words = t("heroHeadline").split(" ")
  const highlights = [
    { title: t("heroFactPool"), caption: t("heroFactPoolCaption") },
    { title: t("heroFactGrounds"), caption: t("heroFactGroundsCaption") },
    { title: t("heroFactGuests"), caption: t("heroFactGuestsCaption") },
    { title: t("heroFactExclusive"), caption: t("heroFactExclusiveCaption") },
  ]

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-foreground text-white grain">
      {/* Background photo */}
      <div ref={bg} className="absolute inset-0 will-change-transform">
        <img
          src="/images/pool.webp"
          alt="Villa Maria Pia swimming pool surrounded by gardens and cypress trees"
          className="hero-fade h-full w-full object-cover object-[50%_72%]"
          fetchPriority="high"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-black/5 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-28 pt-32 sm:px-8 sm:pb-32">
        <div className="word-rise flex flex-wrap items-center gap-2" style={{ animationDelay: "200ms" }}>
          <p className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.25em] backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            {t("heroEyebrow")}
          </p>
          <a
            href="#reviews"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-medium backdrop-blur-md transition-colors hover:bg-white/20"
          >
            <Star className="h-3.5 w-3.5 fill-accent text-accent" />
            {(["google", "airbnb", "booking"] as const)
              .map(
                (p) =>
                  `${SITE_CONFIG.ratings[p].score.toLocaleString(language === "it" ? "it-IT" : "en-GB")} ${p[0].toUpperCase()}${p.slice(1)}`,
              )
              .join(" · ")}
          </a>
        </div>

        {/* key forces the word animation to replay on language change */}
        <h1
          key={language}
          className="mt-6 max-w-5xl text-[2.75rem] leading-[0.95] sm:text-7xl lg:text-[6.5rem] font-light tracking-tight text-balance"
        >
          {words.map((word, i) => (
            <span key={i} className="inline-block overflow-hidden pb-2 align-bottom">
              <span className="word-rise" style={{ animationDelay: `${350 + i * 70}ms` }}>
                {word}&nbsp;
              </span>
            </span>
          ))}
        </h1>

        <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p
            className="word-rise max-w-xl text-base sm:text-lg leading-relaxed text-white/80"
            style={{ animationDelay: `${450 + words.length * 70}ms` }}
          >
            {t("heroSubheadline")}
          </p>

          <div
            className="word-rise flex flex-col gap-3 sm:flex-row"
            style={{ animationDelay: `${600 + words.length * 70}ms` }}
          >
            <a
              href={SITE_CONFIG.vikeyBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-white px-8 text-sm font-medium text-foreground transition-all hover:bg-accent hover:text-white"
            >
              {t("bookYourStay")}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#events"
              className="inline-flex h-14 items-center justify-center rounded-full border border-white/40 bg-white/10 px-8 text-sm font-medium backdrop-blur-md transition-colors hover:bg-white/20"
            >
              {t("planAnEvent")}
            </a>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#estate"
        className="absolute bottom-20 right-6 z-10 hidden flex-col items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-white/70 sm:flex"
      >
        <span className="[writing-mode:vertical-rl]">{t("scrollDown")}</span>
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </a>

      {/* Key facts: a quiet, static strip */}
      <ul className="relative z-10 grid grid-cols-2 border-t border-white/20 bg-black/25 backdrop-blur-md lg:grid-cols-4">
        {highlights.map((item, i) => (
          <li
            key={item.title}
            className={`px-5 py-3.5 sm:px-8 lg:py-5 ${i % 2 === 1 ? "border-l border-white/15" : ""} ${
              i >= 2 ? "max-lg:border-t max-lg:border-white/15" : ""
            } ${i === 2 ? "lg:border-l lg:border-white/15" : ""}`}
          >
            <p className="font-serif text-lg leading-tight sm:text-2xl">{item.title}</p>
            <p className="mt-1 hidden text-xs uppercase tracking-[0.18em] text-white/60 sm:block">{item.caption}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
