import Script from "next/script";
import { GTM_ID } from "@/lib/analytics";

/**
 * Loads the Google Tag Manager container named in NEXT_PUBLIC_GTM_ID.
 * Renders nothing when the variable is empty, so local development stays clean.
 * <GtmHead /> goes in <head>, <GtmNoScript /> straight after <body> opens.
 */
export function GtmHead() {
  if (!GTM_ID) return null;
  return (
    <Script id="gtm-base" strategy="afterInteractive">{`
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
(function(w,d,s,l,i){var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}</Script>
  );
}

export function GtmNoScript() {
  if (!GTM_ID) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
