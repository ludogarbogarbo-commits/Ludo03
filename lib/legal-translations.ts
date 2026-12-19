import type { Language } from "./translations"

type CookieRow = { name: string; provider: string; purpose: string; duration: string }
type Section = { title: string; paragraphs: string[]; cookies?: CookieRow[] }

type LegalStrings = {
  bannerTitle: string
  bannerText: string
  bannerPolicyLink: string
  acceptAll: string
  rejectAll: string
  customize: string
  savePreferences: string
  close: string
  prefsTitle: string
  prefsIntro: string
  necessaryTitle: string
  necessaryDesc: string
  alwaysActive: string
  analyticsTitle: string
  analyticsDesc: string
  footerPrivacy: string
  footerCookiePrefs: string
  formPrivacyNotice: string
  formPrivacyLink: string
  policyTitle: string
  policyLastUpdated: string
  backToSite: string
  cookieTableHeaders: [string, string, string, string]
  sections: Section[]
}

const COOKIE_TECH = (lang: Language): CookieRow[] => [
  {
    name: "vmp_consent",
    provider: lang === "it" ? "Questo sito" : "This website",
    purpose:
      lang === "it"
        ? "Memorizza le tue scelte sui cookie"
        : "Stores your cookie choices",
    duration: lang === "it" ? "6 mesi" : "6 months",
  },
]

const COOKIE_ANALYTICS = (lang: Language): CookieRow[] => [
  {
    name: "_ga, _ga_*",
    provider: "Google Analytics 4 (Google Ireland Ltd.)",
    purpose:
      lang === "it"
        ? "Statistiche di visita: pagine e sezioni viste, provenienza, dispositivo, interazioni"
        : "Visit statistics: pages and sections viewed, traffic source, device, interactions",
    duration: lang === "it" ? "fino a 2 anni" : "up to 2 years",
  },
  {
    name: "_clck, _clsk, CLID, MUID",
    provider: "Microsoft Clarity (Microsoft Ireland Operations Ltd.)",
    purpose:
      lang === "it"
        ? "Mappe di calore e registrazioni anonime della navigazione (i testi inseriti nei moduli sono oscurati)"
        : "Heatmaps and anonymous session replays (text typed into forms is masked)",
    duration: lang === "it" ? "da 1 giorno a 1 anno" : "1 day to 1 year",
  },
]

export const legalTranslations: Record<Language, LegalStrings> = {
  en: {
    bannerTitle: "Your privacy",
    bannerText:
      "We use technical cookies that are needed for the site to work. With your consent we also use analytics cookies (Google Analytics and Microsoft Clarity) to understand how visitors use the site and improve it. You can accept, reject or choose, and change your mind at any time from “Cookie preferences” at the bottom of the page.",
    bannerPolicyLink: "Privacy & Cookie Policy",
    acceptAll: "Accept all",
    rejectAll: "Reject all",
    customize: "Customize",
    savePreferences: "Save preferences",
    close: "Close and reject",
    prefsTitle: "Cookie preferences",
    prefsIntro: "Choose which cookies you allow. Technical cookies cannot be turned off because the site needs them.",
    necessaryTitle: "Technical cookies",
    necessaryDesc: "Required for the site to work and to remember your choices. Anonymous, cookie-free visit counts (Vercel Web Analytics) are also included here.",
    alwaysActive: "Always active",
    analyticsTitle: "Analytics cookies",
    analyticsDesc: "Help us understand which sections interest visitors, how they reach us and where the site can be improved (Google Analytics 4, Microsoft Clarity).",
    footerPrivacy: "Privacy & Cookie Policy",
    footerCookiePrefs: "Cookie preferences",
    formPrivacyNotice: "We use your details only to reply to your request.",
    formPrivacyLink: "Privacy Policy",
    policyTitle: "Privacy & Cookie Policy",
    policyLastUpdated: "Last updated",
    backToSite: "Back to the site",
    cookieTableHeaders: ["Cookie", "Provider", "Purpose", "Duration"],
    sections: [
      {
        title: "1. Data controller",
        paragraphs: ["{controller}"],
      },
      {
        title: "2. Data you send us",
        paragraphs: [
          "When you fill in the event request form we receive your name, email, phone number, event date, number of guests and message. We use them only to reply to your request and, if you wish, to prepare a quote (legal basis: pre-contractual measures taken at your request, Art. 6(1)(b) GDPR).",
          "The request is delivered to us by email through Resend (Resend Inc., USA), a transactional email service bound by data processing terms and the EU Standard Contractual Clauses. We keep requests for as long as needed to handle them and in any case no longer than 24 months, unless a booking follows.",
          "If you contact us by phone, WhatsApp or email, the data you share is used only to answer you.",
        ],
      },
      {
        title: "3. Browsing data and hosting",
        paragraphs: [
          "The site is hosted by Vercel Inc. Its servers record technical data (such as IP address and browser type) needed to deliver the pages and keep them secure. We use Vercel Web Analytics to count visits in aggregate form: it uses no cookies and does not identify you.",
        ],
      },
      {
        title: "4. Technical cookies",
        paragraphs: ["These cookies are needed for the site to work and do not require your consent."],
        cookies: COOKIE_TECH("en"),
      },
      {
        title: "5. Analytics cookies (only with your consent)",
        paragraphs: [
          "These cookies are set only if you click “Accept all” or enable them in “Cookie preferences”. They help us understand how the site is used, for example which sections are viewed most, which buttons are clicked and where visitors leave. IP addresses are not stored by Google Analytics 4 and Microsoft Clarity masks the text you type. Data may be transferred to the USA under the EU-US Data Privacy Framework.",
        ],
        cookies: COOKIE_ANALYTICS("en"),
      },
      {
        title: "6. Managing your choices",
        paragraphs: [
          "You can change or withdraw your consent at any time from the “Cookie preferences” link at the bottom of every page. If you withdraw consent, analytics cookies are deleted. You can also block cookies in your browser settings.",
          "Links to external services (booking on Vikey, WhatsApp) follow the privacy policies of those services.",
        ],
      },
      {
        title: "7. Your rights",
        paragraphs: [
          "You can ask for access to, correction or deletion of your data, restriction of or objection to processing, and data portability (Arts. 15-22 GDPR) by writing to {email}. You also have the right to lodge a complaint with the Italian Data Protection Authority (Garante per la protezione dei dati personali, www.garanteprivacy.it).",
        ],
      },
    ],
  },
  it: {
    bannerTitle: "La tua privacy",
    bannerText:
      "Usiamo cookie tecnici necessari al funzionamento del sito. Con il tuo consenso usiamo anche cookie statistici (Google Analytics e Microsoft Clarity) per capire come viene usato il sito e migliorarlo. Puoi accettare, rifiutare o scegliere, e cambiare idea in qualsiasi momento da “Preferenze cookie” in fondo alla pagina.",
    bannerPolicyLink: "Privacy & Cookie Policy",
    acceptAll: "Accetta tutti",
    rejectAll: "Rifiuta tutti",
    customize: "Personalizza",
    savePreferences: "Salva preferenze",
    close: "Chiudi e rifiuta",
    prefsTitle: "Preferenze cookie",
    prefsIntro: "Scegli quali cookie consentire. I cookie tecnici non si possono disattivare perché servono al funzionamento del sito.",
    necessaryTitle: "Cookie tecnici",
    necessaryDesc: "Necessari al funzionamento del sito e a ricordare le tue scelte. Include anche il conteggio anonimo delle visite senza cookie (Vercel Web Analytics).",
    alwaysActive: "Sempre attivi",
    analyticsTitle: "Cookie statistici",
    analyticsDesc: "Ci aiutano a capire quali sezioni interessano, da dove arrivano i visitatori e cosa migliorare (Google Analytics 4, Microsoft Clarity).",
    footerPrivacy: "Privacy & Cookie Policy",
    footerCookiePrefs: "Preferenze cookie",
    formPrivacyNotice: "Usiamo i tuoi dati solo per rispondere alla tua richiesta.",
    formPrivacyLink: "Informativa privacy",
    policyTitle: "Privacy & Cookie Policy",
    policyLastUpdated: "Ultimo aggiornamento",
    backToSite: "Torna al sito",
    cookieTableHeaders: ["Cookie", "Fornitore", "Finalità", "Durata"],
    sections: [
      {
        title: "1. Titolare del trattamento",
        paragraphs: ["{controller}"],
      },
      {
        title: "2. Dati che ci invii",
        paragraphs: [
          "Quando compili il modulo di richiesta per un evento riceviamo nome, email, telefono, data dell'evento, numero di ospiti e messaggio. Li usiamo solo per rispondere alla tua richiesta e, se lo desideri, preparare un preventivo (base giuridica: misure precontrattuali adottate su tua richiesta, art. 6.1.b GDPR).",
          "La richiesta ci arriva via email tramite Resend (Resend Inc., USA), servizio di invio email vincolato da accordo sul trattamento dei dati e dalle Clausole Contrattuali Standard UE. Conserviamo le richieste per il tempo necessario a gestirle e comunque non oltre 24 mesi, salvo che ne segua una prenotazione.",
          "Se ci contatti per telefono, WhatsApp o email, i dati che condividi sono usati solo per risponderti.",
        ],
      },
      {
        title: "3. Dati di navigazione e hosting",
        paragraphs: [
          "Il sito è ospitato da Vercel Inc. I suoi server registrano dati tecnici (come indirizzo IP e tipo di browser) necessari a fornire le pagine e a mantenerle sicure. Usiamo Vercel Web Analytics per contare le visite in forma aggregata: non usa cookie e non ti identifica.",
        ],
      },
      {
        title: "4. Cookie tecnici",
        paragraphs: ["Questi cookie servono al funzionamento del sito e non richiedono il consenso."],
        cookies: COOKIE_TECH("it"),
      },
      {
        title: "5. Cookie statistici (solo con il tuo consenso)",
        paragraphs: [
          "Questi cookie vengono installati solo se clicchi “Accetta tutti” o li attivi in “Preferenze cookie”. Ci aiutano a capire come viene usato il sito, ad esempio quali sezioni sono più viste, quali pulsanti vengono cliccati e dove i visitatori abbandonano. Google Analytics 4 non memorizza gli indirizzi IP e Microsoft Clarity oscura i testi digitati. I dati possono essere trasferiti negli USA nell'ambito del Data Privacy Framework UE-USA.",
        ],
        cookies: COOKIE_ANALYTICS("it"),
      },
      {
        title: "6. Gestire le tue scelte",
        paragraphs: [
          "Puoi modificare o revocare il consenso in qualsiasi momento dal link “Preferenze cookie” in fondo a ogni pagina. Se revochi il consenso, i cookie statistici vengono cancellati. Puoi anche bloccare i cookie dalle impostazioni del browser.",
          "I link a servizi esterni (prenotazione su Vikey, WhatsApp) seguono le informative privacy di quei servizi.",
        ],
      },
      {
        title: "7. I tuoi diritti",
        paragraphs: [
          "Puoi chiedere accesso, rettifica o cancellazione dei tuoi dati, limitazione o opposizione al trattamento e portabilità (artt. 15-22 GDPR) scrivendo a {email}. Hai anche il diritto di proporre reclamo al Garante per la protezione dei dati personali (www.garanteprivacy.it).",
        ],
      },
    ],
  },
}
