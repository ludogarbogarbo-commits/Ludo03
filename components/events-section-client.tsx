"use client"

import type React from "react"

import { useState } from "react"
import { SITE_CONFIG } from "@/lib/constants"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Phone, Mail, MessageCircle, CheckCircle, ArrowRight, Clock } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import Link from "next/link"
import { trackEvent } from "@/lib/analytics"
import { legalTranslations } from "@/lib/legal-translations"
import { Reveal } from "./motion/reveal"

export function EventsSectionClient() {
  const { t, language } = useLanguage()
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+39",
    phone: "",
    eventDate: "",
    guests: "",
    message: "",
  })

  const countryCodes = [
    { code: "+1", country: "USA/Canada" },
    { code: "+39", country: "Italy" },
    { code: "+44", country: "United Kingdom" },
    { code: "+33", country: "France" },
    { code: "+49", country: "Germany" },
    { code: "+34", country: "Spain" },
    { code: "+31", country: "Netherlands" },
    { code: "+46", country: "Sweden" },
    { code: "+41", country: "Switzerland" },
    { code: "+43", country: "Austria" },
    { code: "+45", country: "Denmark" },
    { code: "+47", country: "Norway" },
    { code: "+48", country: "Poland" },
    { code: "+32", country: "Belgium" },
    { code: "+30", country: "Greece" },
    { code: "+351", country: "Portugal" },
    { code: "+358", country: "Finland" },
    { code: "+60", country: "Malaysia" },
    { code: "+65", country: "Singapore" },
    { code: "+852", country: "Hong Kong" },
    { code: "+81", country: "Japan" },
    { code: "+61", country: "Australia" },
    { code: "+64", country: "New Zealand" },
    { code: "+55", country: "Brazil" },
    { code: "+54", country: "Argentina" },
    { code: "+56", country: "Chile" },
    { code: "+57", country: "Colombia" },
    { code: "+58", country: "Venezuela" },
    { code: "+966", country: "Saudi Arabia" },
    { code: "+971", country: "United Arab Emirates" },
  ]

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsapp.replace(/[^\d]/g, "")}`

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)
    
    // Validate phone is required
    if (!formData.phone.trim()) {
      setError(t("phone") + " is required")
      setIsLoading(false)
      return
    }
    
    try {
      const fullPhone = formData.countryCode + formData.phone.replace(/\s+/g, "")
      const submitData = { ...formData, phone: fullPhone }
      
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submitData),
      })

      const data = await response.json()

      if (response.ok && data.ok) {
        trackEvent("generate_lead", { form: "event_inquiry", guests: formData.guests || undefined })
        setIsSubmitted(true)
        // Reset form after showing success
        setTimeout(() => {
          setFormData({ name: "", email: "", countryCode: "+39", phone: "", eventDate: "", guests: "", message: "" })
          setIsSubmitted(false)
        }, 3000)
      } else {
        setError(data.error || "Failed to submit inquiry. Please try again.")
      }
    } catch (err) {
      console.error("Error submitting form:", err)
      setError("An error occurred. Please try again later.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const eventTypes = [
    t("eventTypeWeddings"),
    t("eventTypePrivateCelebrations"),
    t("eventTypeCorporateRetreats"),
    t("eventTypeDaytimeGatherings"),
  ]

  const fieldClass =
    "h-12 rounded-xl border-border/70 bg-secondary/40 px-4 text-base transition-colors focus-visible:border-primary focus-visible:bg-background focus-visible:ring-primary/20"

  return (
    <section id="events" className="relative bg-foreground text-white">
      {/* Immersive banner */}
      <div className="relative overflow-hidden grain">
        <img
          src="/images/events-hero.jpg"
          alt="Events at Villa Maria Pia"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/40 via-foreground/30 to-foreground" />
        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-8 sm:pb-24 sm:pt-44">
          <Reveal>
            <p className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-accent">
              <span className="h-px w-8 bg-current" />
              {t("eventsEyebrow")}
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 text-6xl sm:text-8xl lg:text-[9rem] font-light leading-[0.85] tracking-tight">
              {t("eventsTitle")}
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-8 max-w-2xl text-base sm:text-lg leading-relaxed text-white/80 text-pretty">
              {t("eventsDescription")}
            </p>
          </Reveal>
          <div className="mt-10 flex flex-wrap gap-3">
            {eventTypes.map((type, index) => (
              <Reveal key={index} delay={220 + index * 70}>
                <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm backdrop-blur-md transition-colors hover:border-accent hover:bg-accent/20">
                  {type}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 sm:pb-36">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Contact Box */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 sm:p-10 backdrop-blur">
              <h3 className="text-3xl font-light">{t("forEventInquiries")}</h3>

              <div className="mt-8 space-y-3">
                <div className="flex items-center gap-4 rounded-2xl bg-white/5 p-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-[0.15em] text-white/50">{t("callUs")}</p>
                    <a href={`tel:${SITE_CONFIG.phone}`} className="block text-lg font-medium hover:text-accent transition-colors">
                      {SITE_CONFIG.phone}
                    </a>
                    <p className="mt-1 text-xs text-white/50">
                      {t("orLabel")}{" "}
                      <a href={`tel:${SITE_CONFIG.phone2}`} className="hover:text-accent transition-colors">
                        {SITE_CONFIG.phone2}
                      </a>
                    </p>
                  </div>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl bg-[#25D366]/10 p-4 transition-colors hover:bg-[#25D366]/20"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#25D366]/20">
                    <MessageCircle className="h-5 w-5 text-[#25D366]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs uppercase tracking-[0.15em] text-white/50">{t("contactViaWhatsApp")}</p>
                    <p className="text-lg font-medium text-[#25D366]">WhatsApp</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-[#25D366] transition-transform group-hover:translate-x-1" />
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="group flex items-center gap-4 rounded-2xl bg-white/5 p-4 transition-colors hover:bg-white/10"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs uppercase tracking-[0.15em] text-white/50">{t("emailUs")}</p>
                    <p className="text-[15px] sm:text-lg font-medium break-all">{SITE_CONFIG.email}</p>
                  </div>
                  <ArrowRight className="hidden sm:block h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
                </a>
              </div>

              <p className="mt-auto flex items-center gap-2 pt-8 text-sm text-white/60">
                <Clock className="h-4 w-4 text-accent" />
                {t("eventResponseTime")}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="inline-flex h-12 sm:flex-1 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-white"
                >
                  <Phone className="h-4 w-4" />
                  {t("callNow")}
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex h-12 sm:flex-1 items-center justify-center gap-2 rounded-full border border-white/25 px-6 text-sm font-medium transition-colors hover:bg-white/10"
                >
                  <Mail className="h-4 w-4" />
                  {t("sendEmail")}
                </a>
              </div>
            </div>
          </Reveal>

          {/* Inquiry Form — submission logic, field names and the /api/inquiry endpoint are unchanged */}
          <Reveal delay={120} className="lg:col-span-7">
            <div className="h-full rounded-[2rem] bg-background p-5 text-foreground shadow-2xl shadow-black/30 sm:p-10">
              {isSubmitted ? (
                <div className="flex h-full min-h-[400px] flex-col items-center justify-center text-center animate-in fade-in zoom-in-95 duration-500">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/15">
                    <CheckCircle className="h-10 w-10 text-accent" />
                  </div>
                  <h3 className="mt-6 text-4xl font-light text-foreground">{t("thankYou")}</h3>
                  <p className="mt-4 text-muted-foreground">{t("thankYouMessage")}</p>
                  <Button variant="outline" className="mt-8 rounded-full bg-transparent" onClick={() => setIsSubmitted(false)}>
                    {t("submitAnotherInquiry")}
                  </Button>
                </div>
              ) : (
                <>
                  <h3 className="text-3xl sm:text-4xl font-light text-foreground">{t("eventInquiry")}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {t("inquiryFormDescription")}
                  </p>

                  {error && (
                    <div className="mt-6 rounded-xl border border-destructive/30 bg-destructive/10 p-4 animate-in fade-in slide-in-from-top-2" role="alert">
                      <p className="text-sm text-destructive">{error}</p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-xs uppercase tracking-[0.12em] text-muted-foreground">{t("name")} *</Label>
                        <Input
                          id="name"
                          name="name"
                          autoComplete="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className={fieldClass}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-xs uppercase tracking-[0.12em] text-muted-foreground">{t("email")} *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className={fieldClass}
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                      <div className="space-y-2">
                        <Label htmlFor="countryCode" className="text-xs uppercase tracking-[0.12em] text-muted-foreground">{t("phoneCountryCode")} *</Label>
                        <select
                          id="countryCode"
                          name="countryCode"
                          value={formData.countryCode}
                          onChange={(e) => setFormData({ ...formData, countryCode: e.target.value })}
                          required
                          className="h-12 w-full rounded-xl border border-border/70 bg-secondary/40 px-4 text-base md:text-sm outline-none transition-colors focus:border-primary focus:bg-background focus:ring-[3px] focus:ring-primary/20"
                        >
                          {countryCodes.map((item) => (
                            <option key={item.code} value={item.code}>
                              {item.code} {item.country}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-xs uppercase tracking-[0.12em] text-muted-foreground">{t("phoneNumber")} *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel-national"
                          placeholder="1234567890"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className={fieldClass}
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="eventDate" className="text-xs uppercase tracking-[0.12em] text-muted-foreground">{t("eventDate")} *</Label>
                        <Input
                          id="eventDate"
                          name="eventDate"
                          type="date"
                          value={formData.eventDate}
                          onChange={handleChange}
                          required
                          className={fieldClass}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="guests" className="text-xs uppercase tracking-[0.12em] text-muted-foreground">{t("numberOfGuests")} *</Label>
                        <Input
                          id="guests"
                          name="guests"
                          type="number"
                          inputMode="numeric"
                          value={formData.guests}
                          onChange={handleChange}
                          required
                          className={fieldClass}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-xs uppercase tracking-[0.12em] text-muted-foreground">{t("message")}</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder={t("message")}
                        className="resize-none rounded-xl border-border/70 bg-secondary/40 px-4 py-3 text-base transition-colors focus-visible:border-primary focus-visible:bg-background focus-visible:ring-primary/20"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="group h-14 w-full rounded-full bg-primary text-base text-primary-foreground hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isLoading ? (
                        <span className="inline-flex items-center gap-2">
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                          {t("sending")}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-2">
                          {t("submitInquiry")}
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      )}
                    </Button>
                    <p className="text-center text-xs text-muted-foreground">
                      {legalTranslations[language].formPrivacyNotice}{" "}
                      <Link href="/privacy" className="underline underline-offset-2 hover:text-foreground">
                        {legalTranslations[language].formPrivacyLink}
                      </Link>
                    </p>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
