"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue,
} from "framer-motion";
import { Desk, SH, SW, focusOf } from "./Desk";
import { Headline } from "./Headline";
import { sections } from "@/content/sections";

// The desk tour: the page scrolls, the desk stays, and a camera moves from object to object.
// Stop 0 is the hero, then one stop per object, then the whole desk again with the call to action.

type Stop =
  | { kind: "hero" }
  | { kind: "piece"; piece: string; href: string; part: string; object: string; title: string; line: string; cta: string; slug?: string }
  | { kind: "outro" };

const SECTION_ORDER: [string, string][] = [
  ["blueprint", "engineering"], ["chalkboard", "teaching"], ["mic", "content"], ["books", "history"],
  ["lamp", "siraj"], ["laptop", "apps"], ["jar", "finance"], ["bulb", "ideas"],
];

const STOPS: Stop[] = [
  { kind: "hero" },
  {
    kind: "piece", piece: "sam", href: "/about", part: "00", object: "The person at the desk", title: "Hi, I'm Samuel.",
    line: "Mechanical engineer from Alexandria, teacher for ten years, and a builder of apps, courses and content. Everything I make sits on this desk.",
    cta: "About me",
  },
  ...SECTION_ORDER.map(([piece, slug]): Stop => {
    const s = sections.find((x) => x.slug === slug)!;
    return { kind: "piece", piece, slug, href: `/${slug}`, part: s.part, object: s.object, title: s.title, line: s.blurb, cta: `Open ${s.title}` };
  }),
  { kind: "outro" },
];

const N = STOPS.length;
const STEP_VH = 90; // scroll length of one stop
const HOLD = 0.28; // how long the camera rests on each stop (in stops)

type Cam = { x: number; y: number; s: number };

// Where the camera sits for every stop, for a viewport of vw × vh. The stage is laid out vw wide at scale 1.
function cameraFor(vw: number, vh: number): Cam[] {
  const wide = vw >= 900;
  const base = vw / SW; // stage px per stage unit at scale 1
  const stageH = vw * (SH / SW);
  const aim = (cx: number, cy: number, s: number, tx: number, ty: number): Cam => ({ x: tx - cx * base * s, y: ty - cy * base * s, s });

  return STOPS.map((stop) => {
    if (stop.kind === "hero") {
      const s = wide ? Math.min(0.64, (vh * 0.8) / stageH) : Math.min(1.08, (vh * 0.46) / stageH);
      return wide ? aim(SW / 2, SH * 0.52, s, vw * 0.7, vh * 0.55) : aim(SW / 2, SH * 0.5, s, vw / 2, vh * 0.7);
    }
    if (stop.kind === "outro") {
      // the desk sits fully below the call to action, cord included
      const textBottom = vh * 0.09 + (wide ? 200 : 250);
      const room = Math.max(vh - textBottom - 16, vh * 0.3);
      const s = Math.min(wide ? 0.66 : 1.02, room / stageH);
      return aim(SW / 2, 0, s, vw / 2, textBottom + 8);
    }
    const f = focusOf(stop.piece)!;
    const targetH = wide ? vh * 0.56 : vh * 0.36;
    const maxW = wide ? vw * 0.4 : vw * 0.8;
    const s = Math.min(targetH / (f.h * base), maxW / (f.h * base * 1.6), 6);
    return wide ? aim(f.cx, f.cy, s, vw * 0.7, vh * 0.52) : aim(f.cx, f.cy, s, vw / 2, vh * 0.33);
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

function Panel({ stop, count, wide }: { stop: Extract<Stop, { kind: "piece" }>; count?: number; wide: boolean }) {
  return (
    <motion.div
      key={stop.piece}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
      className={wide ? "flex max-w-[460px] flex-col gap-5" : "flex flex-col gap-3"}
    >
      <p className="font-mono text-[12px] font-semibold tracking-[1.5px] text-denim md:text-[13px]">
        PART {stop.part} — {stop.object.toUpperCase()}
      </p>
      <h2 className="font-display text-[40px] font-extrabold leading-[0.98] tracking-[-1.5px] md:text-[68px] md:tracking-[-2.5px]">{stop.title}</h2>
      <p className="text-[17px] leading-[1.5] text-ink-soft md:text-[21px]">{stop.line}</p>
      <div className="flex flex-wrap items-center gap-4 pt-1">
        <Link href={stop.href} className="inline-flex h-[50px] items-center rounded-full bg-ink px-6 font-bold text-white transition-colors hover:bg-denim">
          {stop.cta} →
        </Link>
        {count !== undefined && (
          <span className="font-mono text-[12px] font-semibold tracking-[1px] text-muted">
            {count > 0 ? `${count} ${count === 1 ? "PIECE" : "PIECES"} OF WORK` : "BEING DRAWN — COMING SOON"}
          </span>
        )}
      </div>
    </motion.div>
  );
}

// Reduced motion: the desk as a still hero, then a plain index of what's on it.
function StillDesk() {
  return (
    <section className="flex flex-col gap-10 px-5 pb-16 pt-[124px] md:px-16 md:pt-[130px]">
      <div className="flex flex-col items-center gap-8 lg:flex-row">
        <div className="flex w-full flex-col gap-7 lg:w-[500px] lg:shrink-0">
          <p className="font-mono text-[13px] font-semibold tracking-[1.5px] text-denim">SAMUEL EDWARD — ALEXANDRIA, EG</p>
          <Headline />
          <p className="text-[20px] font-medium leading-[1.45] text-ink-soft md:text-[22px]">Engineer by training.<br />Teacher by heart.<br />Builder by habit.</p>
        </div>
        <div className="w-full flex-1"><Desk /></div>
      </div>
      <nav id="explore" aria-label="On the desk">
        <ul className="grid gap-x-10 border-t-[1.5px] border-ink sm:grid-cols-2">
          {sections.map((s) => (
            <li key={s.slug} className="border-b border-ink/20">
              <Link href={`/${s.slug}`} className="flex items-baseline gap-4 py-4 hover:text-denim">
                <span className="font-mono text-[12px] font-semibold text-denim">{s.part}</span>
                <span className="font-display text-[22px] font-extrabold">{s.title}</span>
                <span className="hidden text-[14px] text-muted md:inline">{s.blurb}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}

export function DeskTour({ counts }: { counts: Record<string, number> }) {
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

  const cams = useMemo(() => (size ? cameraFor(size.vw, size.vh) : STOPS.map(() => ({ x: 0, y: 0, s: 1 }))), [size]);
  const cam = useCamera(t, cams);

  const heroOpacity = useTransform(t, [0, 0.35], [1, 0]);
  const heroY = useTransform(t, [0, 0.35], [0, -48]);
  const outroOpacity = useTransform(t, [N - 1.4, N - 1 - HOLD], [0, 1]);
  const hintOpacity = useTransform(t, [0, 0.15], [1, 0]);

  if (reduce) return <StillDesk />;

  const wide = (size?.vw ?? 1200) >= 900;
  const stop = STOPS[active];
  const focus = stop.kind === "piece" ? stop.piece : undefined;

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (span * i) / (N - 1), behavior: "smooth" });
  };

  return (
    <div ref={track} className="relative" style={{ height: `${(N - 1) * STEP_VH + 100}svh` }}>
      {/* "Work" in the header lands on the first object */}
      <span id="explore" aria-hidden className="absolute left-0" style={{ top: `${STEP_VH}svh` }} />

      <div className="sticky top-0 h-svh w-full overflow-hidden">
        {/* warm light behind the desk */}
        <div aria-hidden className="tour-light pointer-events-none absolute inset-0" />

        {/* the camera */}
        <motion.div
          className="absolute left-0 top-0 will-change-transform"
          style={{ width: size?.vw ?? "100vw", x: cam.x, y: cam.y, scale: cam.s, transformOrigin: "0 0", opacity: size ? 1 : 0 }}
        >
          <Desk focus={focus} fade={stop.kind !== "piece"} />
        </motion.div>

        {/* HERO */}
        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className={`tour-hero absolute z-20 flex flex-col gap-6 px-5 md:px-16 ${wide ? "inset-y-0 left-0 w-[46%] justify-center pb-10 pt-[110px]" : "inset-x-0 top-[128px]"} ${active === 0 ? "" : "pointer-events-none"}`}
        >
          <p className="font-mono text-[13px] font-semibold tracking-[1.5px] text-denim">SAMUEL EDWARD — ALEXANDRIA, EG</p>
          <Headline />
          <p className="text-[19px] font-medium leading-[1.45] text-ink-soft md:text-[22px]">
            Engineer by training.<br />Teacher by heart.<br />Builder by habit.
          </p>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => goTo(1)} className="inline-flex h-[52px] items-center rounded-full bg-ink px-6 font-bold text-white hover:bg-denim">
              Take the tour ↓
            </button>
            <Link href="/cv" className="inline-flex h-[52px] items-center rounded-full border-[1.5px] border-ink px-6 font-bold hover:bg-white">See my CV</Link>
          </div>
        </motion.div>

        {/* scroll hint */}
        <motion.p style={{ opacity: hintOpacity }} className={`pointer-events-none absolute bottom-6 z-20 -translate-x-1/2 font-mono text-[12px] font-semibold tracking-[2px] text-muted ${wide ? "left-[70%]" : "left-1/2"}`}>
          <span className="tour-bounce inline-block">SCROLL TO EXPLORE ↓</span>
        </motion.p>

        {/* paper wash behind the text, so it never sits on a busy blur */}
        <div
          aria-hidden
          className={`pointer-events-none absolute z-10 transition-opacity duration-500 ${stop.kind === "piece" ? "opacity-100" : "opacity-0"} ${wide ? "inset-y-0 left-0 w-[58%] bg-gradient-to-r from-paper from-40% via-paper/80 via-70% to-transparent" : "inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-paper from-50% via-paper/80 via-75% to-transparent"}`}
        />

        {/* PANELS */}
        <div
          className={`absolute z-20 ${wide ? "left-0 top-1/2 w-[44%] -translate-y-1/2 pl-16 pr-6" : "inset-x-0 bottom-0 px-5 pb-8"}`}
        >
          <AnimatePresence mode="wait">
            {stop.kind === "piece" && <Panel key={stop.piece} stop={stop} wide={wide} count={stop.slug ? counts[stop.slug] ?? 0 : undefined} />}
          </AnimatePresence>
        </div>

        {/* OUTRO */}
        <motion.div
          style={{ opacity: outroOpacity }}
          className={`absolute inset-x-0 top-[9vh] z-20 flex flex-col items-center gap-5 px-5 text-center ${stop.kind === "outro" ? "" : "pointer-events-none"}`}
        >
          <p className="font-mono text-[13px] font-semibold tracking-[1.5px] text-denim">THAT&apos;S THE DESK</p>
          <h2 className="font-display text-[40px] font-extrabold leading-none tracking-[-1.5px] md:text-[64px] md:tracking-[-2.5px]">
            Let&apos;s make something <span className="text-denim">simple.</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/cv" className="inline-flex h-[52px] items-center rounded-full bg-denim px-6 font-bold text-white hover:bg-ink">Hire Sam →</Link>
            <a href="mailto:samueledward.sea@gmail.com" className="inline-flex h-[52px] items-center rounded-full border-[1.5px] border-ink bg-paper px-6 font-bold hover:bg-white">Say hello</a>
            <button type="button" onClick={() => goTo(0)} className="inline-flex h-[52px] items-center rounded-full px-4 font-bold text-denim hover:text-ink">Back to top ↑</button>
          </div>
        </motion.div>

        {/* PROGRESS RAIL */}
        <nav aria-label="Tour stops" className={`absolute z-30 flex gap-2.5 ${wide ? "right-6 top-1/2 -translate-y-1/2 flex-col" : "left-1/2 top-[84px] -translate-x-1/2"} ${active === 0 || active === N - 1 ? "pointer-events-none opacity-0" : "opacity-100"} transition-opacity duration-500`}>
          {STOPS.map((s, i) =>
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
                  <span className="pointer-events-none absolute right-6 whitespace-nowrap rounded-full bg-ink px-2.5 py-1 font-mono text-[11px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
                    {s.title.toUpperCase()}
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
