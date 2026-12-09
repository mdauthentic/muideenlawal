import type { MetadataRoute } from "next";
import { entries } from "@/content/entries";

const HOST = "https://muideenlawal.com";

const appPages = [
  "/recurden/privacy",
  "/recurden/support",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: HOST, lastModified, changeFrequency: "monthly", priority: 1 },
    ...entries.map((entry) => ({
      url: `${HOST}/${entry.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...appPages.map((path) => ({
      url: `${HOST}${path}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.4,
    })),
  ];
}
