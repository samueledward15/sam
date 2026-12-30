"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Desk } from "./Desk";
import { COPY, HeroText, stopsFor, type Lang, type Stop } from "./DeskTour";
import { ZButton } from "./ZDoor";
import { PIECES } from "@/content/pieces";
import { sections } from "@/content/sections";

// Phones: the whole desk as a still hero, then a swipe deck with one card per object.
// Tapping an object on the desk slides the deck to its card. No scroll-jacking, so nothing can overlap,
// and it behaves the same with reduced motion (only the smooth scrolling is dropped).

type Piece = Extract<Stop, { kind: "piece" }>;

const tintOf = (slug?: string) => sections.find((s) => s.slug === slug)?.tint ?? "#ECE5D8";

export function MobileDesk({ counts, lang, morph }: { counts: Record<string, number>; lang: Lang; morph: boolean }) {
  const c = COPY[lang];
  const ar = lang === "ar";
  const reduce = useReducedMotion();
  const cards = useMemo(() => stopsFor(lang).filter((s): s is Piece => s.kind === "piece"), [lang]);
  const total = cards.length + 1; // + the closing card
  const deck = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // the card most in view is the active one (works the same left-to-right and right-to-left)
  useEffect(() => {
    const root = rail.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { root, threshold: 0.6 },
    );
    root.querySelectorAll("[data-i]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [total]);

  const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
  const goTo = (i: number) => {
    const el = rail.current?.querySelector<HTMLElement>(`[data-i="${Math.max(0, Math.min(total - 1, i))}"]`);
    el?.scrollIntoView({ behavior, block: "nearest", inline: "center" });
  };
  const pick = (id: string) => {
    deck.current?.scrollIntoView({ behavior, block: "start" });
    goTo(cards.findIndex((s) => s.piece === id));
  };

  const meta = ar ? "text-[13px] font-bold" : "font-mono text-[11px] font-semibold tracking-[1.2px]";
  const arrow = "inline-flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-ink bg-paper text-[19px] font-bold disabled:opacity-25";

  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section className="flex flex-col gap-6 px-5 pt-[124px]">
        <HeroText lang={lang} />
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={() => deck.current?.scrollIntoView({ behavior, block: "start" })} className="inline-flex h-[52px] items-center rounded-full bg-ink px-6 font-bold text-white">
            {c.tour}
          </button>
          <Link href="/cv" className="inline-flex h-[52px] items-center rounded-full border-[1.5px] border-ink px-6 font-bold">{c.cv}</Link>
        </div>
        <div className="relative -mx-2 mt-2" dir="ltr">
          <div aria-hidden className="tour-light pointer-events-none absolute inset-0" />
          <Desk onPick={pick} morph={morph} />
        </div>
        <p className={`-mt-2 text-center text-muted ${meta}`}>{c.tap}</p>
      </section>

      {/* SWIPE DECK */}
      <section ref={deck} id="explore" aria-label={c.onDesk} className="scroll-mt-4 pb-14 pt-10">
        <div className="mb-4 flex items-baseline justify-between px-5">
          <h2 className={`text-denim ${ar ? "text-[15px] font-bold" : "font-mono text-[13px] font-semibold tracking-[1.5px]"}`}>{c.onDesk}</h2>
          <span className="font-mono text-[13px] font-semibold text-muted" dir="ltr">
            {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>

        <div
          ref={rail}
          className="flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto overscroll-x-contain px-[9vw] pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {cards.map((s, i) => {
            const count = s.slug ? counts[s.slug] ?? 0 : undefined;
            return (
              <article
                key={s.piece}
                data-i={i}
                className="flex w-[82vw] max-w-[380px] shrink-0 snap-center flex-col overflow-hidden rounded-[28px] border-[1.5px] border-ink"
                style={{ background: tintOf(s.slug) }}
              >
                <div className="flex h-[min(170px,24svh)] items-center justify-center px-6 pt-6">
                  <Image src={PIECES[s.piece]} alt="" sizes="70vw" className="h-full w-auto max-w-full object-contain drop-shadow-[0_14px_14px_rgb(30_42_59/0.18)]" />
                </div>
                <div className="flex flex-1 flex-col gap-2.5 bg-paper/70 p-5">
                  <p className={`flex flex-wrap items-center gap-x-2 gap-y-1 ${meta}`}>
                    <span className="text-denim">{c.part(s.part, s.object)}</span>
                    {count !== undefined && <span className="rounded-full bg-ink/[.07] px-2 py-0.5 text-muted">{c.count(count)}</span>}
                  </p>
                  <h3 className={ar ? "text-[30px] font-extrabold leading-[1.25]" : "font-display text-[32px] font-extrabold leading-[1] tracking-[-1px]"}>{s.title}</h3>
                  <p className={`line-clamp-4 text-ink-soft ${ar ? "text-[16px] leading-[1.8]" : "text-[16px] leading-[1.5]"}`}>{s.line}</p>
                  {s.extra && <ZButton href={s.extra.href} label={s.extra.label} className="mt-auto justify-center" />}
                  <Link href={s.href} className={`${s.extra ? "mt-1" : "mt-auto"} inline-flex h-[50px] items-center justify-center rounded-full bg-ink px-6 font-bold text-white`}>
                    {s.cta} {ar ? "←" : "→"}
                  </Link>
                </div>
              </article>
            );
          })}

          {/* closing card */}
          <article data-i={cards.length} className="flex w-[82vw] max-w-[380px] shrink-0 snap-center flex-col justify-center gap-5 rounded-[28px] bg-ink p-7 text-white">
            <p className={`text-lamp ${ar ? "text-[15px] font-bold" : "font-mono text-[12px] font-semibold tracking-[1.5px]"}`}>{c.outroEyebrow}</p>
            <h3 className={ar ? "text-[36px] font-extrabold leading-[1.3]" : "font-display text-[38px] font-extrabold leading-[1] tracking-[-1.5px]"}>
              {c.outroA}<span className="text-lamp">{c.outroB}</span>
            </h3>
            <div className="flex flex-col gap-3">
              <Link href="/cv" className="inline-flex h-[52px] items-center justify-center rounded-full bg-lamp px-6 font-bold text-ink">{c.hire}</Link>
              <a href="mailto:samuel@samueledward.com" className="inline-flex h-[52px] items-center justify-center rounded-full border-[1.5px] border-white/60 px-6 font-bold">{c.hello}</a>
            </div>
          </article>
        </div>

        {/* dots + arrows */}
        <div className="mt-4 flex items-center justify-between gap-3 px-5">
          <div className="flex flex-wrap gap-1.5">
            {Array.from({ length: total }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={i < cards.length ? cards[i].title : c.outroEyebrow}
                aria-current={i === active ? "step" : undefined}
                className="flex h-6 w-4 items-center justify-center"
              >
                <span className={`block rounded-full transition-all ${i === active ? "h-2.5 w-2.5 bg-lamp" : "h-1.5 w-1.5 bg-ink/25"}`} />
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label={c.prev} className={arrow}>{ar ? "→" : "←"}</button>
            <button type="button" onClick={() => goTo(active + 1)} disabled={active === total - 1} aria-label={c.next} className={arrow}>{ar ? "←" : "→"}</button>
          </div>
        </div>
      </section>
    </div>
  );
}
