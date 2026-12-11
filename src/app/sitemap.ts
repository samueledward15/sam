import type { MetadataRoute } from "next";
import { sections } from "@/content/sections";
import { getItems } from "@/lib/content";

const BASE = "https://samueledward.com";

// Every public page: home (EN + AR), the fixed pages, each section and each piece of work.
export default function sitemap(): MetadataRoute.Sitemap {
  const fixed = ["", "/ar", "/about", "/cv", "/brands"].map((p) => ({ url: `${BASE}${p}`, priority: p === "" ? 1 : 0.8 }));
  const pages = sections.flatMap((s) => [
    { url: `${BASE}/${s.slug}`, priority: 0.7 },
    ...getItems(s.slug).map((i) => ({ url: `${BASE}/${s.slug}/${i.slug}`, priority: 0.6 })),
  ]);
  return [...fixed, ...pages];
}
