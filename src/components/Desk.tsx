"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useRef } from "react";

import chalkboard from "../../public/desk/chalkboard.webp";
import bulb from "../../public/desk/bulb.webp";
import sam from "../../public/desk/sam.webp";
import desk from "../../public/desk/desk.webp";
import mic from "../../public/desk/mic.webp";
import blueprint from "../../public/desk/blueprint.webp";
import books from "../../public/desk/books.webp";
import lamp from "../../public/desk/lamp.webp";
import laptop from "../../public/desk/laptop.webp";
import jar from "../../public/desk/jar.webp";

// Sam's desk — v5: a kit of separate clay pieces (Gemini renders, cut out with rembg)
// placed on the page's own paper. Positions are in a 840×700 stage, turned into %.
const SW = 840;
const SH = 700;

type Piece = {
  id: string; src: StaticImageData; x: number; y: number; w: number; z: number;
  depth: number; // parallax strength: wall < desk < things in front
  href?: string; label?: string; delay: number; className?: string;
};

const pieces: Piece[] = [
  { id: "chalkboard", src: chalkboard, x: 38, y: 22, w: 236, z: 1, depth: 4, href: "/teaching", label: "Teaching", delay: 0.15 },
  { id: "sam", src: sam, x: 263, y: 50, w: 314, z: 3, depth: 8, href: "/about", label: "About Sam", delay: 0.05, className: "desk-sam" },
  { id: "desk", src: desk, x: 44, y: 346, w: 752, z: 5, depth: 10, delay: 0, className: "desk-fade" },
  { id: "mic", src: mic, x: 176, y: 238, w: 62, z: 6, depth: 12, href: "/content", label: "Content", delay: 0.35 },
  { id: "blueprint", src: blueprint, x: 52, y: 302, w: 186, z: 7, depth: 13, href: "/engineering", label: "Engineering", delay: 0.3 },
  { id: "books", src: books, x: 212, y: 300, w: 120, z: 7, depth: 13, href: "/history", label: "Church History", delay: 0.4 },
  { id: "lamp", src: lamp, x: 540, y: 200, w: 104, z: 8, depth: 14, href: "/siraj", label: "Siraj", delay: 0.45 },
  { id: "laptop", src: laptop, x: 628, y: 270, w: 150, z: 7, depth: 13, href: "/apps", label: "Apps", delay: 0.5 },
  { id: "jar", src: jar, x: 740, y: 304, w: 58, z: 8, depth: 14, href: "/finance", label: "Finance", delay: 0.55 },
];

const pct = (v: number, of: number) => `${(v / of) * 100}%`;
const box = (x: number, y: number, w: number) => ({ left: pct(x, SW), top: pct(y, SH), width: pct(w, SW) });

function Label({ text }: { text: string }) {
  return (
    <span className="desk-label absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 font-mono text-[11px] font-semibold tracking-[1px] text-white md:text-[12px]">
      {text.toUpperCase()} →
    </span>
  );
}

export function Desk() {
  const stage = useRef<HTMLDivElement>(null);

  // Mouse parallax: the stage exposes --px/--py in [-1, 1]; each piece moves by its depth.
  const onMove = (e: React.PointerEvent) => {
    const el = stage.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--px", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    el.style.setProperty("--py", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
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
      className="desk-stage relative w-full"
      style={{ aspectRatio: `${SW} / ${SH}` }}
      role="group"
      aria-label="Sam's desk — each object opens a section"
    >
      {/* Ideas: the hanging bulb sways from its cord */}
      <Link href="/ideas" aria-label="Ideas" className="desk-piece desk-bulb absolute" style={{ ...box(702, 0, 42), height: pct(200, SH), zIndex: 2, ["--d" as string]: 3, ["--delay" as string]: "0.6s" }}>
        <span className="desk-glow absolute left-1/2 top-[66%] aspect-square w-[330%] -translate-x-1/2 -translate-y-1/2 rounded-full" />
        <span className="absolute left-1/2 top-0 h-[74%] w-[1.5px] -translate-x-1/2 bg-[#2B3440]" />
        <span className="desk-lift absolute bottom-0 left-0 w-full">
          <Label text="Ideas" />
          <Image src={bulb} alt="" sizes="60px" className="block h-auto w-full" priority />
        </span>
      </Link>

      {/* the lamp's warm light on the desk and wall */}
      <span className="desk-glow desk-glow-lamp absolute aspect-square rounded-full" style={{ ...box(470, 150, 250), zIndex: 9 }} />

      {pieces.map((p) => {
        const style = { ...box(p.x, p.y, p.w), zIndex: p.z, ["--d" as string]: p.depth, ["--delay" as string]: `${p.delay}s` };
        const img = <Image src={p.src} alt={p.href ? "" : "Sam's wooden desk"} sizes={`${Math.round(p.w * 1.2)}px`} priority className="block h-auto w-full" />;
        return p.href ? (
          <Link key={p.id} href={p.href} aria-label={p.label} className={`desk-piece absolute ${p.className ?? ""}`} style={style}>
            <span className="desk-lift relative block">
              <Label text={p.label!} />
              {img}
            </span>
          </Link>
        ) : (
          <div key={p.id} className={`desk-piece absolute ${p.className ?? ""}`} style={style}>{img}</div>
        );
      })}
    </div>
  );
}
