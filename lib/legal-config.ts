// Dati del titolare del trattamento mostrati nella Privacy & Cookie Policy.
// DA COMPLETARE con i dati reali (nome/ragione sociale, indirizzo, P.IVA o codice fiscale).
// I campi vuoti non vengono mostrati.
export const LEGAL_CONFIG = {
  controllerName: "Villa Maria Pia",
  controllerAddress: "",
  vatNumber: "",
  privacyEmail: "mariapiaeventi@gmail.com",
  lastUpdated: "2026-12-19",
}

// ID degli strumenti di analisi: si impostano come variabili d'ambiente su Vercel.
// Se non sono impostati, lo strumento non viene caricato.
export const ANALYTICS_CONFIG = {
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
  clarityProjectId: process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || "",
}
