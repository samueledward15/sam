import Link from "next/link";
import { sections } from "@/content/sections";

// Mobile version of the desk: a horizontal shelf of cards (and a full grid on desktop, below the desk).
export function Shelf() {
  return (
    <section id="explore" aria-labelledby="shelf-title" className="px-5 pb-12 md:px-16">
      <div className="mb-4 flex items-baseline justify-between">
        <h2 id="shelf-title" className="font-mono text-[13px] font-semibold tracking-[1.5px] text-muted">ON THE DESK</h2>
        <span className="font-mono text-[13px] text-muted md:hidden">swipe →</span>
      </div>
      <ul className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
        {sections.map((s) => (
          <li key={s.slug} className="shrink-0 snap-start basis-[200px] md:basis-auto">
            <Link
              href={`/${s.slug}`}
              className="flex h-[180px] flex-col justify-between rounded-[26px] p-5 transition-transform hover:-translate-y-1"
              style={{ background: s.tint }}
            >
              <span className="font-mono text-[12px] font-semibold tracking-[1px] text-denim">PART {s.part}</span>
              <span>
                <span className="block font-display text-[24px] font-extrabold leading-none">{s.title}</span>
                <span className="mt-2 block text-[14px] leading-snug text-ink-soft">{s.blurb}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
