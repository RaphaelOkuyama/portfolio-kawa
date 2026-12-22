import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { dict, isLang } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Raphael Okuyama";

export default async function OgImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = dict[isLang(lang) ? lang : "pt"].hero;
  // ImageResponse reads neither WOFF2 nor WebP, hence the .woff copies and the JPEG.
  // Literal paths: the bundler ships only these three files with the function.
  const [mincho, gothic, mountains] = await Promise.all([
    readFile(join(process.cwd(), "src/fonts/shippori-mincho-800.woff")),
    readFile(join(process.cwd(), "src/fonts/zen-kaku-gothic-new-400.woff")),
    readFile(join(process.cwd(), "public/art/og.jpg")),
  ]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 72px 64px", background: "#eee7d8", color: "#15120e", fontFamily: "Gothic" }}>
        <img src={`data:image/jpeg;base64,${mountains.toString("base64")}`} alt="" width={1200} height={630} style={{ position: "absolute", top: 0, left: 0 }} />
        <div style={{ position: "absolute", top: 64, right: 96, width: 150, height: 150, borderRadius: 999, background: "#b8321a", opacity: 0.9 }} />
        <div style={{ fontFamily: "Mincho", fontSize: 138, lineHeight: 1, letterSpacing: -5 }}>{t.first}</div>
        <div style={{ fontFamily: "Mincho", fontSize: 138, lineHeight: 1, letterSpacing: -5, paddingLeft: 76 }}>{t.last}</div>
        <div style={{ marginTop: 30, fontFamily: "Mincho", fontSize: 38 }}>{t.role}</div>
        <div style={{ marginTop: 10, maxWidth: 640, fontSize: 28, lineHeight: 1.4, color: "#3a342c" }}>{t.proof}</div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Mincho", data: mincho, weight: 800 },
        { name: "Gothic", data: gothic, weight: 400 },
      ],
    },
  );
}
