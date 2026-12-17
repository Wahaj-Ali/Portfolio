import "lenis/dist/lenis.css";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Analytics } from "@vercel/analytics/next";
import { Archivo, Montserrat, Noto_Sans_Arabic } from "next/font/google";
import { useRouter } from "next/router";
import { useEffect } from "react";
import SkipLink from "@/components/SkipLink";
import BackToTop from "@/components/BackToTop";
import SmoothScroll from "@/components/SmoothScroll";
import { isRtlLocale } from "@/i18n/config";

const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  variable: "--font-montserrat",
  display: "swap",
  /* Variable (100–900): the About approach block uses light 300 and a 700 hover weight. */
});

/* Wide display face for the hero title, brand plate and bar labels (variable width axis). */
const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  axes: ["wdth"],
});

const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
  display: "swap",
  weight: ["500", "600"],
});

export default function App({ Component, pageProps }: AppProps) {
  const { locale } = useRouter();
  const isRtl = isRtlLocale(locale || "en");

  useEffect(() => {
    const lang = locale || "en";
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
  }, [isRtl, locale]);

  return (
    <div
      className={`${montserrat.variable} ${archivo.variable} ${notoSansArabic.variable} ${
        isRtl ? notoSansArabic.className : montserrat.className
      }`}
    >
      <SmoothScroll />
      <SkipLink />
      <BackToTop />
      <Component {...pageProps} />
      <Analytics />
    </div>
  );
}
