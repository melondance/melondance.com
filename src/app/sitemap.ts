import type { MetadataRoute } from "next";
import { stages } from "@/content/stages";
import { publications } from "@/content/publications";
import { locations } from "@/content/locations";
import { initiatives } from "@/content/initiatives";
import { videos } from "@/content/media";
import { newsArticles } from "@/content/news";

const base = "https://melondance.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/beliefs", "/founder", "/founder/timeline", "/path", "/library", "/locations", "/locations/map", "/initiatives", "/media", "/news", "/membership", "/membership/evaluation", "/membership/courses", "/membership/certificate", "/membership/dashboard", "/membership/events", "/faq", "/legal/privacy", "/legal/terms", "/legal/assets"];
  const dynamicRoutes = [
    ...["origins", "foundational-truths", "eternal-seed", "nature-of-rind", "sacred-varieties", "humanity-and-vine"].map((p) => `/about/${p}`),
    ...["principles", "guided-thumping", "rind-resonance", "seed-separation", "meditation-hydration", "ceremonies", "daily-practice"].map((p) => `/beliefs/${p}`),
    ...["sacred-harvest", "marriage", "naming", "memorial"].map((p) => `/beliefs/ceremonies/${p}`),
    ...["early-life", "discovery", "works", "archive", "legacy"].map((p) => `/founder/${p}`),
    ...stages.map((p) => `/path/${p.slug}`),
    ...publications.map((p) => `/library/${p.slug}`),
    ...locations.map((p) => `/locations/${p.slug}`),
    ...initiatives.map((p) => `/initiatives/${p.slug}`),
    ...videos.map((p) => `/media/${p.slug}`),
    ...newsArticles.map((p) => `/news/${p.slug}`),
  ];
  return [...staticRoutes, ...dynamicRoutes].map((route) => ({ url: `${base}${route}`, lastModified: new Date("2026-12-20") }));
}
