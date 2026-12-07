import type { Metadata } from "next";
import Link from "next/link";
import { SectionShell } from "@/components/SectionShell";

export const metadata: Metadata = { title: "Brands", description: "The brands Sam built: Z-Youtubian, Siraj and Comnt Academy." };

// Each brand keeps its own colours on this page, like a row of business cards.
const BRANDS = [
  {
    href: "/content/z-youtubian", name: "Z-Youtubian", nameAr: "اليوتيوبي", kind: "YouTube channel",
    line: "A detective who digs through YouTube and only reports back what's worth your time.",
    img: "/brands/z-youtubian/mascot-idle.svg", bg: "#E30E0E", fg: "#FFF6EC", art: "#FFF6EC",
  },
  {
    href: "/siraj/siraj", name: "Siraj", nameAr: "سراج", kind: "Coptic youth brand",
    line: "A light for a new generation: games, workshops, videos and apps for youth and their servants.",
    img: "/brands/siraj/mark.svg", bg: "#1F3A75", fg: "#FFFAF0", art: "#F5ECDC",
  },
  {
    href: "/teaching/comnt-academy", name: "Comnt Academy", nameAr: "كومنت", kind: "Interactive lessons",
    line: "Science in Egyptian Arabic that moves in front of you: lessons, virtual labs and games.",
    img: "/brands/comnt/mint-wave.svg", bg: "#7BB526", fg: "#22375C", art: "#FFFBF3",
  },
];

export default function Brands() {
  return (
    <SectionShell part="—" title="Brands" kicker="Things with a name" piece="/desk/lamp.webp">
      <p className="mb-8 max-w-[60ch] text-[19px] leading-relaxed text-ink-soft">
        Three brands, each with its own design system. Every page below is drawn in that brand&apos;s own colours and fonts.
      </p>
      <ul className="grid gap-5 md:grid-cols-3">
        {BRANDS.map((b) => (
          <li key={b.href}>
            <Link
              href={b.href}
              className="group flex h-full flex-col overflow-hidden rounded-[26px] border-[1.5px] border-ink transition-transform hover:-translate-y-1"
              style={{ background: b.bg, color: b.fg }}
            >
              <div className="grid h-[200px] place-items-center" style={{ background: b.art }}>
                <img src={b.img} alt="" className="h-[150px] w-auto transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-6">
                <p className="font-mono text-[12px] font-semibold tracking-[1.5px] opacity-80">{b.kind.toUpperCase()}</p>
                <p className="font-display text-[28px] font-extrabold leading-tight tracking-[-1px]">
                  {b.name} <span lang="ar" className="text-[22px] font-bold">| {b.nameAr}</span>
                </p>
                <p className="text-[15.5px] leading-[1.55] opacity-90">{b.line}</p>
                <span className="mt-auto pt-3 font-bold">Open the brand →</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
