import Script from "next/script";
import { GTM_CONTAINER_ID } from "@/lib/site";

/**
 * §51 — "analytics disappear" is an explicit failure condition.
 *
 * The live site loads GTM container GTM-NCWXC847. That exact container is
 * preserved here so every existing tag, conversion goal and Search Console /
 * Ads link keeps firing after the migration.
 *
 * Loaded with `afterInteractive` so it never blocks the LCP (§45), and the
 * noscript iframe is kept for parity with the original implementation.
 */
export function GoogleTagManager() {
  if (!GTM_CONTAINER_ID) return null;

  return (
    <Script id="gtm-init" strategy="afterInteractive">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_CONTAINER_ID}');`}
    </Script>
  );
}

export function GoogleTagManagerNoScript() {
  if (!GTM_CONTAINER_ID) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_CONTAINER_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
