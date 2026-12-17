import { Html, Head, Main, NextScript, type DocumentProps } from "next/document";
import { defaultLocale, isRtlLocale } from "@/i18n/config";

/* Hides hero elements pre-paint so the load animation doesn't flash; failsafe reveals after 2.6 s. */
const HERO_GATE = `(function(d){try{if(/^\\/((en|es|ar|ur)\\/?)?$/.test(location.pathname)&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('ov-pre');setTimeout(function(){d.classList.remove('ov-pre')},2600);}}catch(e){}})(document.documentElement);`;

/* Language and direction come from the request locale, so /ar and /ur are served right-to-left
   (and announced in the right language) before any script runs. _app keeps them in sync on switches. */
export default function Document({ locale }: DocumentProps) {
  const lang = locale || defaultLocale;
  return (
    <Html lang={lang} dir={isRtlLocale(lang) ? "rtl" : "ltr"}>
      <Head>
        <script dangerouslySetInnerHTML={{ __html: HERO_GATE }} />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
