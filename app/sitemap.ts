import type { MetadataRoute } from "next";
import { mockNews } from "@/data/mock-db";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://toptyzhka.ru";

const STATIC_ROUTES: Array<{
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
}> = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/groups", priority: 0.9, changeFrequency: "monthly" },
  { path: "/enrollment", priority: 0.9, changeFrequency: "monthly" },
  { path: "/news", priority: 0.8, changeFrequency: "weekly" },
  { path: "/contacts", priority: 0.8, changeFrequency: "yearly" },
  { path: "/about", priority: 0.7, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages = STATIC_ROUTES.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const newsPages = mockNews.map((news) => ({
    url: `${baseUrl}/news/${news.id}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...pages, ...newsPages];
}
