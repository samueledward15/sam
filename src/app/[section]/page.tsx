import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { sections, getSection } from "@/content/sections";
import { SectionShell, ComingSoon } from "@/components/SectionShell";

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

  return (
    <SectionShell part={s.part} title={s.title} kicker={s.object} tint={s.tint}>
      <ComingSoon what={s.blurb} />
    </SectionShell>
  );
}
