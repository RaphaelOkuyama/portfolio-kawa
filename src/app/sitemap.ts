import type { MetadataRoute } from "next";
import { langs } from "@/lib/content";

const base = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  return langs.map((l) => ({ url: `${base}/${l}`, changeFrequency: "monthly", priority: l === "pt" ? 1 : 0.8 }));
}
