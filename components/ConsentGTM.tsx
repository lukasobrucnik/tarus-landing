"use client";

import * as React from "react";
import Script from "next/script";

const STORAGE_KEY = "tarus-cookie-consent";

// Google Tag Manager (Google Ads conversion tracking) is loaded only after
// the visitor accepts in CookieBanner — Consent Mode v2 "basic": nothing from
// Google runs before consent, and once it does, consent is set to granted
// before the container loads.
export function ConsentGTM({ gtmId }: { gtmId: string }) {
  const [accepted, setAccepted] = React.useState(false);

  React.useEffect(() => {
    const sync = () => setAccepted(window.localStorage.getItem(STORAGE_KEY) === "accepted");
    sync();
    window.addEventListener("tarus-consent", sync);
    return () => window.removeEventListener("tarus-consent", sync);
  }, []);

  if (!accepted) return null;

  return (
    <Script id="gtm-consent-loader" strategy="afterInteractive">
      {`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'granted',
  ad_user_data: 'granted',
  ad_personalization: 'granted',
  analytics_storage: 'granted'
});
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer',${JSON.stringify(gtmId)});
`}
    </Script>
  );
}

// Push a conversion event for GTM. Safe to call without consent: if GTM is
// not loaded, the entry just sits in an array nobody reads.
export function pushDataLayer(event: string, params: Record<string, unknown> = {}) {
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
}
