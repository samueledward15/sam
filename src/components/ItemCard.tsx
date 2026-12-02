import Link from "next/link";
import type { Item } from "@/lib/content";
import { formatDate } from "@/lib/content";

export function ItemCard({ item, tint }: { item: Item; tint: string }) {
  const thumb = item.youtube ? `https://i.ytimg.com/vi/${item.youtube}/hqdefault.jpg` : item.cover;
  return (
    <Link
      href={`/${item.section}/${item.slug}`}
      className="group flex flex-col overflow-hidden rounded-[26px] border-[1.5px] border-ink bg-white transition-transform hover:-translate-y-1"
    >
      {thumb ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={thumb} alt="" className={`aspect-video w-full border-b-[1.5px] border-ink ${item.coverBg ? "object-contain p-4" : "object-cover"}`} style={item.coverBg ? { background: item.coverBg } : undefined} loading="lazy" />
      ) : (
        <span className="block aspect-video w-full border-b-[1.5px] border-ink" style={{ background: tint }} />
      )}
      <span className="flex flex-1 flex-col gap-2 p-5">
        <span className="font-mono text-[12px] font-semibold tracking-[1px] text-denim">
          {[item.kind, formatDate(item.date)].filter(Boolean).join(" · ").toUpperCase()}
        </span>
        <span className="font-display text-[22px] font-extrabold leading-tight" lang={item.lang} dir={item.lang === "ar" ? "rtl" : undefined}>{item.title}</span>
        <span className="text-[15px] leading-snug text-ink-soft" lang={item.lang} dir={item.lang === "ar" ? "rtl" : undefined}>{item.summary}</span>
      </span>
    </Link>
  );
}
