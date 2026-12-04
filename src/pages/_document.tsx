import { Html, Head, Main, NextScript } from "next/document";

/* Hides hero elements pre-paint so the load animation doesn't flash; failsafe reveals after 2.6 s. */
const HERO_GATE = `(function(d){try{if(/^\\/((en|es|ar|ur)\\/?)?$/.test(location.pathname)&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('ov-pre');setTimeout(function(){d.classList.remove('ov-pre')},2600);}}catch(e){}})(document.documentElement);`;

export default function Document() {
  return (
    <Html lang="en" dir="ltr">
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
