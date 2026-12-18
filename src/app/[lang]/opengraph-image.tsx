import { ImageResponse } from "next/og";
import { dict, isLang } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Raphael Okuyama";

export default async function OgImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = dict[isLang(lang) ? lang : "pt"].hero;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 80, background: "#eee7d8", color: "#15120e", fontFamily: "serif" }}>
        <div style={{ position: "absolute", top: 70, right: 90, width: 170, height: 170, borderRadius: 999, background: "#b8321a", opacity: 0.9 }} />
        <div style={{ fontSize: 132, fontWeight: 800, lineHeight: 0.9, letterSpacing: -4 }}>Raphael</div>
        <div style={{ fontSize: 132, fontWeight: 800, lineHeight: 0.9, letterSpacing: -4, paddingLeft: 80 }}>Okuyama</div>
        <div style={{ marginTop: 36, fontSize: 36 }}>{`${t.role} — ${t.focus}`}</div>
        <div style={{ marginTop: 8, fontSize: 26, color: "#5c554b" }}>{t.location}</div>
      </div>
    ),
    size,
  );
}
