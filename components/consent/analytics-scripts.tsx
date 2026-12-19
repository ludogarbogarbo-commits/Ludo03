"use client"

import Script from "next/script"
import { ANALYTICS_CONFIG } from "@/lib/legal-config"
import { useConsent } from "./consent-provider"
import { AutoTracking } from "./auto-tracking"

// Google Analytics 4 e Microsoft Clarity vengono caricati SOLO dopo il consenso
// (nessuna richiesta verso Google o Microsoft parte prima della scelta dell'utente).
export function AnalyticsScripts() {
  const { consent } = useConsent()
  if (!consent?.analytics) return null

  const { gaMeasurementId, clarityProjectId } = ANALYTICS_CONFIG
  const safeGa = /^G-[A-Z0-9]+$/.test(gaMeasurementId) ? gaMeasurementId : ""
  const safeClarity = /^[a-z0-9]+$/i.test(clarityProjectId) ? clarityProjectId : ""

  return (
    <>
      {safeGa && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${safeGa}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', {
  analytics_storage: 'granted',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied'
});
gtag('set', 'ads_data_redaction', true);
gtag('js', new Date());
gtag('config', '${safeGa}', { allow_google_signals: false, allow_ad_personalization_signals: false });`}
          </Script>
        </>
      )}
      {safeClarity && (
        <Script id="clarity-init" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "${safeClarity}");
window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });`}
        </Script>
      )}
      {(safeGa || safeClarity) && <AutoTracking />}
    </>
  )
}
