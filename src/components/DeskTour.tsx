"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue,
} from "framer-motion";
import { Desk, SH, SW, focusOf } from "./Desk";
import { Headline } from "./Headline";
import { sections } from "@/content/sections";
import { MobileDesk } from "./MobileDesk";
import { ZButton, Z_SITE } from "./ZDoor";

// The desk tour: the page scrolls, the desk stays, and a camera moves from object to object.
// Stop 0 is the hero, then one stop per object, then the whole desk again with the call to action.

export type Stop =
  | { kind: "hero" }
  | { kind: "piece"; piece: string; href: string; part: string; object: string; title: string; line: string; cta: string; slug?: string; extra?: { href: string; label: string } }
  | { kind: "outro" };

const SECTION_ORDER: [string, string][] = [
  ["blueprint", "engineering"], ["chalkboard", "teaching"], ["mic", "content"], ["books", "research"],
  ["lamp", "siraj"], ["laptop", "apps"], ["jar", "finance"], ["bulb", "ideas"],
];

export type Lang = "en" | "ar";

export const COPY = {
  en: {
    eyebrow: "SAMUEL EDWARD — ALEXANDRIA, EG",
    sub: ["Engineer by training.", "Teacher by heart.", "Builder by habit."],
    tour: "Take the tour ↓", cv: "See my CV", hint: "SCROLL TO EXPLORE ↓",
    me: { object: "The person at the desk", title: "Hi, I'm Samuel.", line: "Mechanical engineer from Alexandria, teacher for ten years, and a builder of apps, courses and content. Everything I make sits on this desk.", cta: "About me" },
    open: (t: string) => `Open ${t}`,
    part: (p: string, o: string) => `PART ${p} — ${o.toUpperCase()}`,
    count: (n: number) => (n > 0 ? `${n} ${n === 1 ? "PIECE" : "PIECES"} OF WORK` : "BEING DRAWN — COMING SOON"),
    outroEyebrow: "THAT'S THE DESK", outroA: "Let's make something ", outroB: "simple.",
    hire: "Hire Sam →", hello: "Say hello", top: "Back to top ↑", rail: "Tour stops", prev: "Previous stop", next: "Next stop", onDesk: "ON THE DESK", tap: "TAP ANYTHING ON THE DESK", swipe: "Swipe →",
  },
  ar: {
    eyebrow: "صموئيل إدوارد — إسكندرية",
    sub: ["مهندس بالدراسة.", "مدرّس بالقلب.", "بنّاء بالعادة."],
    tour: "خد جولة ↓", cv: "السيرة الذاتية", hint: "انزل عشان تتفرج ↓",
    me: { object: "اللي قاعد على المكتب", title: "أهلًا، أنا صموئيل.", line: "مهندس ميكانيكا من إسكندرية، بدرّس بقالي عشر سنين، وببني تطبيقات وكورسات ومحتوى. كل حاجة بعملها موجودة على المكتب ده.", cta: "عنّي" },
    open: (t: string) => `افتح ${t}`,
    part: (p: string, o: string) => `الجزء ${p} — ${o}`,
    count: (n: number) => (n === 0 ? "لسه بنرسمه — قريبًا" : n === 1 ? "مشروع واحد" : n === 2 ? "مشروعين" : `${n} مشاريع`),
    outroEyebrow: "ده المكتب", outroA: "يلا نعمل حاجة ", outroB: "بسيطة.",
    hire: "اشتغل معايا ←", hello: "قول أهلًا", top: "ارجع لفوق ↑", rail: "محطات الجولة", prev: "المحطة اللي فاتت", next: "المحطة الجاية", onDesk: "على المكتب", tap: "دوس على أي حاجة على المكتب", swipe: "← اسحب",
  },
};

export function stopsFor(lang: Lang): Stop[] {
  const c = COPY[lang];
  return [
    { kind: "hero" },
    { kind: "piece", piece: "sam", href: "/about", part: "00", ...c.me },
    ...SECTION_ORDER.map(([piece, slug]): Stop => {
      const s = sections.find((x) => x.slug === slug)!;
      const t = lang === "ar" ? s.ar : s;
      return { kind: "piece", piece, slug, href: `/${slug}`, part: s.part, object: t.object, title: t.title, line: t.blurb, cta: c.open(t.title), extra: slug === "content" ? { href: Z_SITE, label: lang === "ar" ? "موقع اليوتيوبي" : "Z-Youtubian site" } : undefined };
    }),
    { kind: "outro" },
  ];
}

const N = SECTION_ORDER.length + 3;
const STEP_VH = 90; // scroll length of one stop
const HOLD = 0.28; // how long the camera rests on each stop (in stops)

type Cam = { x: number; y: number; s: number };

// Where the camera sits for every stop, for a viewport of vw × vh. The stage is laid out vw wide at scale 1.
function cameraFor(vw: number, vh: number, stops: Stop[], rtl: boolean): Cam[] {
  const wide = vw >= 900;
  const base = vw / SW; // stage px per stage unit at scale 1
  const stageH = vw * (SH / SW);
  const aim = (cx: number, cy: number, s: number, tx0: number, ty: number): Cam => {
    const tx = rtl ? vw - tx0 : tx0; // Arabic reads from the right: the desk sits on the left
    return { x: tx - cx * base * s, y: ty - cy * base * s, s };
  };

  return stops.map((stop) => {
    if (stop.kind === "hero") {
      const s = wide ? Math.min(0.64, (vh * 0.8) / stageH) : Math.min(1.08, (vh * 0.46) / stageH);
      return wide ? aim(SW / 2, SH * 0.52, s, vw * 0.7, vh * 0.55) : aim(SW / 2, SH * 0.5, s, vw / 2, vh * (rtl ? 0.74 : 0.7));
    }
    if (stop.kind === "outro") {
      // the desk sits fully below the call to action, cord included
      const textBottom = vh * 0.09 + (wide ? 200 : 250);
      const room = Math.max(vh - textBottom - 16, vh * 0.3);
      const s = Math.min(wide ? 0.66 : 1.02, room / stageH);
      return aim(SW / 2, 0, s, vw / 2, textBottom + 8);
    }
    const f = focusOf(stop.piece)!;
    const targetH = wide ? vh * 0.56 : vh * 0.4;
    const maxW = wide ? vw * 0.4 : vw * 0.86;
    const s = Math.min(targetH / (f.h * base), maxW / (f.h * base * 1.6), 6);
    return wide ? aim(f.cx, f.cy, s, vw * 0.7, vh * 0.52) : aim(f.cx, f.cy, s, vw / 2, vh * 0.3);
  });
}

// Input/output arrays with a flat "hold" around every stop, so the camera rests, then travels.
function holdKeys(values: number[]) {
  const input: number[] = [];
  const output: number[] = [];
  values.forEach((v, i) => {
    const a = Math.max(0, i - HOLD);
    const b = Math.min(N - 1, i + HOLD);
    input.push(a); output.push(v);
    if (b > a) { input.push(b); output.push(v); }
  });
  return { input, output };
}

function useCamera(t: MotionValue<number>, cams: Cam[]) {
  const kx = holdKeys(cams.map((c) => c.x));
  const ky = holdKeys(cams.map((c) => c.y));
  // Interpolate scale in log space so zooms feel even.
  const ks = holdKeys(cams.map((c) => Math.log(c.s)));
  const x = useTransform(t, kx.input, kx.output);
  const y = useTransform(t, ky.input, ky.output);
  const logS = useTransform(t, ks.input, ks.output);
  const s = useTransform(logS, (v) => Math.exp(v));
  return { x, y, s };
}

type Step = { prev?: () => void; next?: () => void };

function Panel({ stop, count, wide, lang, still, step }: { stop: Extract<Stop, { kind: "piece" }>; count?: number; wide: boolean; lang: Lang; still: boolean; step: Step }) {
  const c = COPY[lang];
  const ar = lang === "ar";
  const meta = ar ? "text-[14px] font-bold" : "font-mono text-[12px] font-semibold tracking-[1.5px] md:text-[13px]";
  const arrow = "inline-flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-ink bg-paper text-[20px] font-bold disabled:opacity-25";
  return (
    <motion.div
      key={stop.piece}
      initial={still ? { opacity: 0 } : { opacity: 0, y: 24 }}
      animate={still ? { opacity: 1 } : { opacity: 1, y: 0 }}
      exit={still ? { opacity: 0 } : { opacity: 0, y: -16 }}
      transition={{ duration: still ? 0.25 : 0.45, ease: [0.2, 0.8, 0.2, 1] }}
      className={wide ? "flex max-w-[460px] flex-col gap-5" : "flex flex-col gap-3"}
    >
      <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 ${meta}`}>
        <span className="text-denim">{c.part(stop.part, stop.object)}</span>
        {count !== undefined && <span className="rounded-full bg-ink/[.06] px-2.5 py-1 text-muted">{c.count(count)}</span>}
      </p>
      <h2 className={ar ? "text-[38px] font-extrabold leading-[1.25] md:text-[60px]" : "font-display text-[40px] font-extrabold leading-[0.98] tracking-[-1.5px] md:text-[68px] md:tracking-[-2.5px]"}>{stop.title}</h2>
      <p className={`text-ink-soft ${ar ? "text-[17px] leading-[1.8] md:text-[20px]" : "text-[17px] leading-[1.5] md:text-[21px]"}`}>{stop.line}</p>
      <div className="flex items-center gap-2.5 pt-1">
        <Link href={stop.href} aria-label={stop.cta} className="inline-flex h-[50px] min-w-0 items-center rounded-full bg-ink px-6 font-bold text-white transition-colors hover:bg-denim">
          <span className="truncate">{wide ? stop.cta : ar ? "افتح" : "Open"} {ar ? "←" : "→"}</span>
        </Link>
        {stop.extra && <ZButton href={stop.extra.href} label={stop.extra.label} />}
        {!wide && (
          <span className="ms-auto flex gap-2">
            <button type="button" onClick={step.prev} disabled={!step.prev} aria-label={c.prev} className={arrow}>{ar ? "→" : "←"}</button>
            <button type="button" onClick={step.next} aria-label={c.next} className={arrow}>{ar ? "←" : "→"}</button>
          </span>
        )}
      </div>
    </motion.div>
  );
}

export function HeroText({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  if (lang === "ar") {
    return (
      <>
        <p className="text-[15px] font-bold text-denim">{c.eyebrow}</p>
        <h1 className="text-[44px] font-extrabold leading-[1.25] md:text-[76px]">
          بخلّي <span className="text-[#8A93A0] line-through decoration-lamp decoration-[6px]">الصعب</span>
          <br />
          <span className="text-denim">بسيط.</span>
        </h1>
        <p className="text-[17px] font-medium leading-[1.6] text-ink-soft md:text-[22px] md:leading-[1.7]">{c.sub.map((l) => <span key={l} className="block">{l}</span>)}</p>
      </>
    );
  }
  return (
    <>
      <p className="font-mono text-[13px] font-semibold tracking-[1.5px] text-denim">{c.eyebrow}</p>
      <Headline />
      <p className="text-[19px] font-medium leading-[1.45] text-ink-soft md:text-[22px]">{c.sub.map((l) => <span key={l} className="block">{l}</span>)}</p>
    </>
  );
}

// Wide screens get the scroll tour; phones get the swipe deck. Until the width is known (server render),
// both are in the page and CSS shows the right one, so nothing jumps or mismatches on hydration.
export function DeskTour({ counts, lang = "en" }: { counts: Record<string, number>; lang?: Lang }) {
  const [wide, setWide] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return (
    <>
      {wide !== false && <div className="max-[899px]:hidden"><ScrollTour counts={counts} lang={lang} morph={wide !== null} /></div>}
      {wide !== true && <div className="min-[900px]:hidden"><MobileDesk counts={counts} lang={lang} morph={wide !== null} /></div>}
    </>
  );
}

function ScrollTour({ counts, lang = "en", morph }: { counts: Record<string, number>; lang?: Lang; morph: boolean }) {
  const c = COPY[lang];
  const rtl = lang === "ar";
  const stops = useMemo(() => stopsFor(lang), [lang]);
  const reduce = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ vw: number; vh: number } | null>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const measure = () => setSize({ vw: window.innerWidth, vh: window.innerHeight });
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 32, mass: 0.6 });
  const t = useTransform(smooth, (p) => p * (N - 1));
  useMotionValueEvent(t, "change", (v) => setActive(Math.min(N - 1, Math.max(0, Math.round(v)))));

  const cams = useMemo(() => (size ? cameraFor(size.vw, size.vh, stops, rtl) : stops.map(() => ({ x: 0, y: 0, s: 1 }))), [size, stops, rtl]);
  const cam = useCamera(t, cams);

  const heroOpacity = useTransform(t, [0, 0.35], [1, 0]);
  const heroY = useTransform(t, [0, 0.35], [0, -48]);
  const outroOpacity = useTransform(t, [N - 1.4, N - 1 - HOLD], [0, 1]);
  const hintOpacity = useTransform(t, [0, 0.15], [1, 0]);

  // Reduced motion: the same tour, but the camera cuts from stop to stop with a short fade instead of flying.
  const still = !!reduce && size !== null; // decided after mount, so the server HTML always matches
  const wide = (size?.vw ?? 1200) >= 900;
  const stop = stops[active];
  const focus = stop.kind === "piece" ? stop.piece : undefined;

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (span * i) / (N - 1), behavior: still ? "auto" : "smooth" });
  };
  const step: Step = { prev: active > 1 ? () => goTo(active - 1) : undefined, next: () => goTo(active + 1) };

  return (
    <div ref={track} className="relative" style={{ height: `${(N - 1) * STEP_VH + 100}svh` }}>
      {/* "Work" in the header lands on the first object */}
      <span id="explore" aria-hidden className="absolute start-0" style={{ top: `${STEP_VH}svh` }} />

      <div className="sticky top-0 h-svh w-full overflow-hidden">
        {/* warm light behind the desk */}
        <div aria-hidden className={`tour-light pointer-events-none absolute inset-0 ${rtl ? "-scale-x-100" : ""}`} />

        {/* the camera (the desk itself never mirrors) */}
        {still ? (
          <AnimatePresence initial={false}>
            <motion.div
              key={active}
              dir="ltr"
              initial={{ opacity: 0 }}
              animate={{ opacity: size ? 1 : 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute left-0 top-0"
              style={{ width: size?.vw ?? "100vw", transform: `translate(${cams[active].x}px, ${cams[active].y}px) scale(${cams[active].s})`, transformOrigin: "0 0" }}
            >
              <Desk focus={focus} fade={stop.kind !== "piece"} morph={morph} />
            </motion.div>
          </AnimatePresence>
        ) : (
          <motion.div
            dir="ltr"
            className="absolute left-0 top-0 will-change-transform"
            style={{ width: size?.vw ?? "100vw", x: cam.x, y: cam.y, scale: cam.s, transformOrigin: "0 0", opacity: size ? 1 : 0 }}
          >
            <Desk focus={focus} fade={stop.kind !== "piece"} morph={morph} />
          </motion.div>
        )}

        {/* HERO */}
        <motion.div
          style={{ opacity: still ? (active === 0 ? 1 : 0) : heroOpacity, y: still ? 0 : heroY }}
          className={`tour-hero absolute z-20 flex flex-col gap-6 px-5 md:px-16 ${wide ? "inset-y-0 start-0 w-[46%] justify-center pb-10 pt-[110px]" : "inset-x-0 top-[128px]"} ${active === 0 ? "" : "pointer-events-none"}`}
        >
          <HeroText lang={lang} />
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => goTo(1)} className="inline-flex h-[52px] items-center rounded-full bg-ink px-6 font-bold text-white hover:bg-denim">
              {c.tour}
            </button>
            <Link href="/cv" className="inline-flex h-[52px] items-center rounded-full border-[1.5px] border-ink px-6 font-bold hover:bg-white">{c.cv}</Link>
          </div>
        </motion.div>

        {/* scroll hint */}
        <motion.p style={{ opacity: hintOpacity }} className={`pointer-events-none absolute bottom-6 z-20 -translate-x-1/2 text-[12px] font-semibold text-muted ${rtl ? "" : "font-mono tracking-[2px]"} ${wide ? (rtl ? "left-[30%]" : "left-[70%]") : "left-1/2"}`}>
          <span className="tour-bounce inline-block">{c.hint}</span>
        </motion.p>

        {/* paper wash behind the text, so it never sits on a busy blur */}
        <div
          aria-hidden
          className={`pointer-events-none absolute z-10 transition-opacity duration-500 ${stop.kind === "piece" ? "opacity-100" : "opacity-0"} ${wide ? `inset-y-0 start-0 w-[58%] ${rtl ? "bg-gradient-to-l" : "bg-gradient-to-r"} from-paper from-40% via-paper/80 via-70% to-transparent` : "inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-paper from-50% via-paper/80 via-75% to-transparent"}`}
        />

        {/* PANELS */}
        <div className={`absolute z-20 ${wide ? "start-0 top-1/2 w-[44%] -translate-y-1/2 ps-16 pe-6" : "inset-x-0 bottom-0 px-5 pb-8"}`}>
          <AnimatePresence mode="wait">
            {stop.kind === "piece" && <Panel key={stop.piece} stop={stop} wide={wide} lang={lang} still={still} step={step} count={stop.slug ? counts[stop.slug] ?? 0 : undefined} />}
          </AnimatePresence>
        </div>

        {/* OUTRO */}
        <motion.div
          style={{ opacity: still ? (active === N - 1 ? 1 : 0) : outroOpacity }}
          className={`absolute inset-x-0 top-[9vh] z-20 flex flex-col items-center gap-5 px-5 text-center ${stop.kind === "outro" ? "" : "pointer-events-none"}`}
        >
          <p className={`text-denim ${rtl ? "text-[15px] font-bold" : "font-mono text-[13px] font-semibold tracking-[1.5px]"}`}>{c.outroEyebrow}</p>
          <h2 className={rtl ? "text-[40px] font-extrabold leading-[1.3] md:text-[60px]" : "font-display text-[40px] font-extrabold leading-none tracking-[-1.5px] md:text-[64px] md:tracking-[-2.5px]"}>
            {c.outroA}<span className="text-denim">{c.outroB}</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/cv" className="inline-flex h-[52px] items-center rounded-full bg-denim px-6 font-bold text-white hover:bg-ink">{c.hire}</Link>
            <a href="mailto:samuel@samueledward.com" className="inline-flex h-[52px] items-center rounded-full border-[1.5px] border-ink bg-paper px-6 font-bold hover:bg-white">{c.hello}</a>
            <button type="button" onClick={() => goTo(0)} className="inline-flex h-[52px] items-center rounded-full px-4 font-bold text-denim hover:text-ink">{c.top}</button>
          </div>
        </motion.div>

        {/* PROGRESS RAIL */}
        <nav aria-label={c.rail} className={`absolute z-30 flex gap-2.5 ${wide ? "end-6 top-1/2 -translate-y-1/2 flex-col" : "left-1/2 top-5 -translate-x-1/2"} ${active === 0 || active === N - 1 ? "pointer-events-none opacity-0" : "opacity-100"} transition-opacity duration-500`}>
          {stops.map((s, i) =>
            s.kind === "piece" ? (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={s.title}
                aria-current={i === active ? "step" : undefined}
                className="group relative flex h-3 w-3 items-center justify-center"
              >
                <span className={`block rounded-full transition-all duration-300 ${i === active ? "h-3 w-3 bg-lamp" : "h-2 w-2 bg-ink/25 group-hover:bg-ink/60"}`} />
                {wide && (
                  <span className={`pointer-events-none absolute end-6 whitespace-nowrap rounded-full bg-ink px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 ${rtl ? "" : "font-mono"}`}>
                    {rtl ? s.title : s.title.toUpperCase()}
                  </span>
                )}
              </button>
            ) : null,
          )}
        </nav>
      </div>
    </div>
  );
}
