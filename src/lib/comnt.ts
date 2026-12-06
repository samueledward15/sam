import { cacheLife } from "next/cache";
import snapshot from "@/content/snapshots/comnt-catalog.json";

export type Bi = { ar: string; en: string };
export type ComntItem = {
  id: string; status: "live" | "soon"; url: string; subject: string; stage: string; lang: string;
  color: string; art: string; title: Bi; level: Bi; unit: Bi; blurb: Bi; types: string[];
  stats: { n: number; ar: string; en: string }[];
};
export type ComntCatalog = {
  updated: string;
  contact: Record<string, string>;
  types: { id: string; ar: string; en: string }[];
  items: ComntItem[];
};

export const HUB = "https://comnt-academy.vercel.app/";

// The hub's own catalog, re-read every few hours: a new app added to Comnt Academy
// shows up here on its own. The bundled snapshot is the fallback.
export async function comntCatalog(): Promise<ComntCatalog> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await fetch(`${HUB}data/catalog.json`);
    if (!res.ok) return snapshot as ComntCatalog;
    const data = (await res.json()) as ComntCatalog;
    return Array.isArray(data.items) && data.items.length ? data : (snapshot as ComntCatalog);
  } catch {
    return snapshot as ComntCatalog;
  }
}
