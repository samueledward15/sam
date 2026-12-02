import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

// Content system: every item on the site is one file at content/<section>/<slug>.mdx.
// The frontmatter (between the --- lines) holds the facts; the body is the story.

export type Item = {
  section: string;
  slug: string;
  title: string;
  summary: string;
  date?: string; // "2026-11" or "2026-11-24"
  kind?: string; // e.g. "Channel", "Video", "Photography", "Design"
  role?: string;
  tags?: string[];
  youtube?: string; // a YouTube video id to embed at the top
  cover?: string; // path under /public
  coverBg?: string; // fill behind a cover that should not be cropped (logos, mascots)
  layout?: string; // a custom brand page, e.g. "z-youtubian"
  links?: { label: string; url: string }[];
  featured?: boolean;
  lang?: "en" | "ar";
  body: string;
};

const ROOT = path.join(process.cwd(), "content");

export function getItems(section: string): Item[] {
  const dir = path.join(ROOT, section);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx") && !f.startsWith("_"))
    .map((f) => read(section, f.replace(/\.mdx$/, "")))
    .filter((i): i is Item => i !== null)
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || (b.date ?? "").localeCompare(a.date ?? ""));
}

export function getItem(section: string, slug: string): Item | null {
  return read(section, slug);
}

function read(section: string, slug: string): Item | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const file = path.join(ROOT, section, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  return { section, slug, title: data.title ?? slug, summary: data.summary ?? "", ...data, date: data.date ? String(data.date) : undefined, body: content } as Item;
}

export function formatDate(d?: string) {
  if (!d) return "";
  const [y, m] = d.split("-");
  if (!m) return y;
  return new Date(Number(y), Number(m) - 1, 1).toLocaleString("en", { month: "short", year: "numeric" });
}
