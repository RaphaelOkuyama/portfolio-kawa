import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import localFont from "next/font/local";
import { dict, isLang, langs } from "@/lib/content";
import "../globals.css";

// Latin + the kanji in use, cut from Google Fonts: 5 files, about 85 KB. next/font/google cannot subset
// Japanese fonts, so it preloaded 482 files (10 MB).
// shortcut: a kanji missing from src/fonts falls back to the system Mincho; re-subset when adding one.
const mincho = localFont({
  src: [
    { path: "../../fonts/shippori-mincho-400.woff2", weight: "400" },
    { path: "../../fonts/shippori-mincho-600.woff2", weight: "600" },
    { path: "../../fonts/shippori-mincho-800.woff2", weight: "800" },
  ],
  variable: "--font-mincho",
});
const gothic = localFont({
  src: [
    { path: "../../fonts/zen-kaku-gothic-new-400.woff2", weight: "400" },
    { path: "../../fonts/zen-kaku-gothic-new-700.woff2", weight: "700" },
  ],
  variable: "--font-gothic",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const viewport: Viewport = { themeColor: "#eee7d8" };

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const { meta } = dict[lang];
  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
    alternates: { canonical: `/${lang}`, languages: { "pt-BR": "/pt", en: "/en" } },
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: "website",
      locale: lang === "pt" ? "pt_BR" : "en_US",
      url: `/${lang}`,
      siteName: "Raphael Okuyama",
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
  };
}

// Runs before paint: marks JS on, flags weak devices / reduced motion so CSS can drop heavy effects,
// and plays the ink intro once per browser session (never with reduced motion). Any input skips it, even before hydration.
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var n=navigator,c=n.connection;if(matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('rm');if((n.hardwareConcurrency&&n.hardwareConcurrency<=4)||(n.deviceMemory&&n.deviceMemory<=4)||(c&&c.saveData))d.classList.add('lite');if(!d.classList.contains('rm')&&!sessionStorage.getItem('ok-intro')){d.classList.add('intro-on','intro-delay');sessionStorage.setItem('ok-intro','1');['pointerdown','keydown','wheel','touchstart'].forEach(function(e){addEventListener(e,function(){d.classList.remove('intro-on','intro-delay');},{once:true,passive:true});});}}catch(e){}})();`;

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang === "pt" ? "pt-BR" : "en"} className={`${mincho.variable} ${gothic.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
