import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import { sections, getSection } from "@/content/sections";
import { getItems, getItem } from "@/lib/content";
import { SectionShell } from "@/components/SectionShell";
import { mdxComponents, YouTube } from "@/components/mdx";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ZYoutubianPage } from "@/components/brands/ZYoutubian";
import { SirajPage } from "@/components/brands/Siraj";
import { ComntPage } from "@/components/brands/Comnt";
import { AiAtWork } from "@/components/AiAtWork";
import { AppCase } from "@/components/AppCase";
import { apps } from "@/content/apps";

const BRAND_LAYOUTS: Record<string, () => Promise<React.ReactElement>> = { "z-youtubian": ZYoutubianPage, siraj: SirajPage, comnt: ComntPage };

export function generateStaticParams() {
  return sections.flatMap((s) => getItems(s.slug).map((i) => ({ section: s.slug, slug: i.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[section]/[slug]">): Promise<Metadata> {
  const { section, slug } = await params;
  const item = getItem(section, slug);
  return item ? { title: item.title, description: item.summary } : {};
}

// One item, drawn like a sheet from an engineering drawing set: title block, specs, then the story.
export default async function ItemPage({ params }: PageProps<"/[section]/[slug]">) {
  const { section, slug } = await params;
  const s = getSection(section);
  const item = s && getItem(section, slug);
  if (!s || !item) notFound();

  if (item.layout === "ai-at-work") return <AiAtWork />;
  if (item.layout === "app" && apps[slug]) return <AppCase slug={slug} app={apps[slug]} />;

  const Brand = item.layout ? BRAND_LAYOUTS[item.layout] : undefined;
  if (Brand) {
    return (
      <>
        <Header />
        <main>{await Brand()}</main>
        <Footer />
      </>
    );
  }

  const specs = [
    ["Type", item.kind],
    ["Role", item.role],
    ["Tools", item.tags?.join(" · ")],
  ].filter(([, v]) => v) as [string, string][];

  return (
    <SectionShell part={s.part} title={item.title} kicker={s.title} tint={s.tint} back={{ href: `/${s.slug}`, label: `BACK TO ${s.title.toUpperCase()}` }} lang={item.lang}>
      <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
        <article lang={item.lang} dir={item.lang === "ar" ? "rtl" : undefined} className="prose-sam min-w-0">
          <p className="text-[20px] leading-relaxed text-ink-soft">{item.summary}</p>
          {item.youtube && <YouTube id={item.youtube} title={item.title} />}
          <MDXRemote source={item.body} components={mdxComponents} />
        </article>

        <aside className="flex flex-col gap-6">
          {specs.length > 0 && (
            <dl className="overflow-hidden rounded-[22px] border-[1.5px] border-ink font-mono text-[13px]">
              {specs.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[84px_1fr] border-b-[1.5px] border-ink last:border-b-0">
                  <dt className="border-r-[1.5px] border-ink px-3 py-2.5 font-semibold text-muted">{k.toUpperCase()}</dt>
                  <dd className="px-3 py-2.5">{v}</dd>
                </div>
              ))}
            </dl>
          )}
          {item.links?.map((l) => {
            const inside = l.url.startsWith("/"); // links inside the site open in place
            return (
              <a key={l.url} href={l.url} {...(inside ? {} : { target: "_blank", rel: "noopener noreferrer" })} className="inline-flex h-11 items-center justify-center rounded-full bg-denim px-5 font-bold text-white hover:bg-ink">
                {l.label} {inside ? "→" : "↗"}
              </a>
            );
          })}
        </aside>
      </div>
    </SectionShell>
  );
}
