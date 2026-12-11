"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useRef, ViewTransition } from "react";
import { ClayTable } from "./ClayTable";

import { PIECES } from "@/content/pieces";

const { chalkboard, bulb, sam, mic, blueprint, books, lamp, laptop, jar } = PIECES;

// Sam's desk — v6: clay pieces (Gemini renders, cut out with rembg) around an SVG clay table.
// Layout follows the approved full-scene render, in its own 2576 × 1720 space.
// Each piece: x (left), bottom (where it stands), w (width); height comes from the image.
export const SW = 2576;
export const SH = 1720;

type Piece = {
  id: string; src: StaticImageData; x: number; bottom: number; w: number; z: number;
  depth: number; href: string; label: string; delay: number; className?: string;
};

// Size order on the desk: laptop > books > lamp > jar (Samuel's rule), mic in between.
const pieces: Piece[] = [
  { id: "chalkboard", src: chalkboard, x: 560, bottom: 650, w: 480, z: 1, depth: 4, href: "/teaching", label: "Teaching", delay: 0.15 },
  { id: "sam", src: sam, x: 840, bottom: 2080, w: 900, z: 3, depth: 8, href: "/about", label: "About Sam", delay: 0.05, className: "desk-sam" },
  { id: "mic", src: mic, x: 712, bottom: 1192, w: 157, z: 6, depth: 12, href: "/content", label: "Content", delay: 0.35 },
  { id: "blueprint", src: blueprint, x: 150, bottom: 1300, w: 540, z: 7, depth: 13, href: "/engineering", label: "Engineering", delay: 0.3 },
  { id: "books", src: books, x: 890, bottom: 1292, w: 330, z: 7, depth: 13, href: "/research", label: "Research", delay: 0.4 },
  { id: "laptop", src: laptop, x: 1610, bottom: 1258, w: 620, z: 6, depth: 13, href: "/apps", label: "Apps", delay: 0.5 },
  { id: "lamp", src: lamp, x: 1345, bottom: 1282, w: 230, z: 8, depth: 14, href: "/siraj", label: "Siraj", delay: 0.45 },
  { id: "jar", src: jar, x: 2150, bottom: 1284, w: 156, z: 8, depth: 14, href: "/finance", label: "Finance", delay: 0.55 },
];

// Centre and height of every object, in stage units — the tour's camera aims at these.
export const BULB = { x: 1765, w: 120, h: 624 };
export function focusOf(id: string): { cx: number; cy: number; h: number } | undefined {
  if (id === "bulb") return { cx: BULB.x + BULB.w / 2, cy: 500, h: 300 };
  // Sam: aim at his face and shoulders, not the whole chair
  if (id === "sam") return { cx: 1290, cy: 620, h: 760 };
  const p = pieces.find((q) => q.id === id);
  if (!p) return undefined;
  const h = (p.w * p.src.height) / p.src.width;
  return { cx: p.x + p.w / 2, cy: p.bottom - h / 2, h };
}

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

function Label({ text }: { text: string }) {
  return (
    <span className="desk-label absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 font-mono text-[11px] font-semibold tracking-[1px] text-white md:text-[12px]">
      {text.toUpperCase()} →
    </span>
  );
}

// onPick: when set (phones), tapping an object calls it instead of opening the section.
// morph: the objects fly into their section page; off while two desks are on the page (before the width is known).
export function Desk({ focus, fade = true, onPick, morph = true }: { focus?: string; fade?: boolean; onPick?: (id: string) => void; morph?: boolean }) {
  const stage = useRef<HTMLDivElement>(null);

  // Mouse parallax: the stage exposes --px/--py in [-1, 1]; each piece moves by its depth.
  const onMove = (e: React.PointerEvent) => {
    const el = stage.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--px", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    el.style.setProperty("--py", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };
  const pick = (id: string) => (e: React.MouseEvent) => {
    if (!onPick) return;
    e.preventDefault();
    onPick(id);
  };
  const onLeave = () => {
    stage.current?.style.setProperty("--px", "0");
    stage.current?.style.setProperty("--py", "0");
  };

  return (
    <div
      ref={stage}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`desk-stage ${fade ? "desk-stage-fade" : ""} relative w-full ${focus ? "has-focus" : ""}`}
      style={{ aspectRatio: `${SW} / ${SH}` }}
      role="group"
      aria-label="Sam's desk — each object opens a section"
    >
      {/* Ideas: the hanging bulb sways from its cord */}
      <Link
        href="/ideas"
        aria-label="Ideas"
        onClick={pick("bulb")}
        className={`desk-piece desk-bulb absolute ${focus === "bulb" ? "is-focus" : ""}`}
        style={{ left: pct(BULB.x, SW), top: 0, width: pct(BULB.w, SW), height: pct(BULB.h, SH), zIndex: 2, ["--d" as string]: 3, ["--delay" as string]: "0.6s" }}
      >
        <span className="desk-glow absolute left-1/2 top-[84%] aspect-square w-[340%] -translate-x-1/2 -translate-y-1/2 rounded-full" />
        {/* clay cord, fading in from above, meets the cord stub in the render */}
        <span className="desk-cord absolute left-1/2 top-0 w-[10.7%] -translate-x-1/2 rounded-full bg-[#303133]" style={{ height: "62%" }} />
        <span className="desk-lift absolute bottom-0 left-0 w-full">
          <Label text="Ideas" />
          <ViewTransition name={morph ? "piece-bulb" : undefined} share="morph" default="none">
            <Image src={bulb} alt="" sizes="(max-width: 900px) 40vw, 16vw" priority className="block h-auto w-full" />
          </ViewTransition>
        </span>
      </Link>

      {/* the table sits in front of Sam, behind the things on it */}
      <div className="desk-piece pointer-events-none absolute inset-0" style={{ zIndex: 5, ["--d" as string]: 10, ["--delay" as string]: "0s" }}>
        <ClayTable />
      </div>

      {/* the lamp's warm light */}
      <span className="desk-glow desk-glow-lamp absolute aspect-square rounded-full" style={{ left: pct(1150, SW), top: pct(700, SH), width: pct(620, SW), zIndex: 9 }} />

      {pieces.map((p) => {
        const h = (p.w * p.src.height) / p.src.width;
        const style = {
          left: pct(p.x, SW), top: pct(p.bottom - h, SH), width: pct(p.w, SW), zIndex: p.z,
          ["--d" as string]: p.depth, ["--delay" as string]: `${p.delay}s`,
        };
        return (
          <Link key={p.id} href={p.href} aria-label={p.label} onClick={pick(p.id)} className={`desk-piece absolute ${p.className ?? ""} ${focus === p.id ? "is-focus" : ""}`} style={style}>
            <span className="desk-lift relative block">
              <Label text={p.label} />
              <ViewTransition name={morph ? `piece-${p.id}` : undefined} share="morph" default="none">
                <Image src={p.src} alt="" sizes={p.id === "sam" ? "(max-width: 900px) 90vw, 45vw" : "(max-width: 900px) 60vw, 34vw"} priority className="block h-auto w-full" />
              </ViewTransition>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
