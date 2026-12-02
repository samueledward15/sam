import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { sections, getSection } from "@/content/sections";
import { getItems } from "@/lib/content";
import { SectionShell, ComingSoon } from "@/components/SectionShell";
import { ItemCard } from "@/components/ItemCard";

export function generateStaticParams() {
  return sections.map((s) => ({ section: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[section]">): Promise<Metadata> {
  const s = getSection((await params).section);
  return s ? { title: s.title, description: s.blurb } : {};
}

export default async function SectionPage({ params }: PageProps<"/[section]">) {
  const s = getSection((await params).section);
  if (!s) notFound();
  const items = getItems(s.slug);

  return (
    <SectionShell part={s.part} title={s.title} kicker={s.object} tint={s.tint} piece={s.piece}>
      {items.length === 0 ? (
        <ComingSoon what={s.blurb} />
      ) : (
        <div className="flex flex-col gap-8">
          <p className="max-w-[60ch] text-[19px] leading-relaxed text-ink-soft">{s.blurb}</p>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <li key={item.slug}><ItemCard item={item} tint={s.tint} /></li>
            ))}
          </ul>
        </div>
      )}
    </SectionShell>
  );
}
