import type React from "react"
import type { Metadata, Viewport } from "next"
import { Cormorant_Garamond, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { LanguageProvider } from "@/lib/language-context"
import { ConsentProvider } from "@/components/consent/consent-provider"
import { CookieBanner } from "@/components/consent/cookie-banner"
import { AnalyticsScripts } from "@/components/consent/analytics-scripts"
import "./globals.css"

const _cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
})

const _inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Villa Maria Pia | Luxury Private Estate",
  description:
    "A private estate for unforgettable stays and elegant events. Two-level central apartment, pool & private jacuzzi, expansive gardens with sport areas.",
  generator: "v0.app",
  openGraph: {
    title: "Villa Maria Pia | Luxury Private Estate",
    description: "A private estate for unforgettable stays and elegant events.",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Villa Maria Pia - Luxury Private Estate",
      },
    ],
  },
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
}

export const viewport: Viewport = {
  themeColor: "#2f4a34",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${_cormorant.variable} ${_inter.variable}`}>
      <body className="font-sans antialiased">
        <LanguageProvider>
          <ConsentProvider>
            {children}
            <CookieBanner />
            <AnalyticsScripts />
          </ConsentProvider>
          {/* Vercel Web Analytics: conteggio visite anonimo e senza cookie, non richiede consenso */}
          <Analytics />
        </LanguageProvider>
      </body>
    </html>
  )
}
