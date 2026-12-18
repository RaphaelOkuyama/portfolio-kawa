import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Shippori_Mincho, Zen_Kaku_Gothic_New } from "next/font/google";
import { dict, isLang, langs } from "@/lib/content";
import "../globals.css";

const mincho = Shippori_Mincho({
  weight: ["400", "600", "800"],
  subsets: ["latin"],
  variable: "--font-mincho",
  display: "swap",
});
const gothic = Zen_Kaku_Gothic_New({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-gothic",
  display: "swap",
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
// and plays the ink intro once per browser session (never with reduced motion).
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var n=navigator,c=n.connection;if(matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('rm');if((n.hardwareConcurrency&&n.hardwareConcurrency<=4)||(n.deviceMemory&&n.deviceMemory<=4)||(c&&c.saveData))d.classList.add('lite');if(!d.classList.contains('rm')&&!sessionStorage.getItem('ok-intro')){d.classList.add('intro-on');sessionStorage.setItem('ok-intro','1');}}catch(e){}})();`;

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
    <html lang={lang === "pt" ? "pt-BR" : "en"} className={`${mincho.variable} ${gothic.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
