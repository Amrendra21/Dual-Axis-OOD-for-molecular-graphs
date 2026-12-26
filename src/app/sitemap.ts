import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://dual-axis-ood.vercel.app";
  return [
    { url: `${base}/`, lastModified: new Date("2026-12-26") },
    { url: `${base}/paper/`, lastModified: new Date("2026-12-26") },
    { url: `${base}/team/`, lastModified: new Date("2026-12-26") },
  ];
}
