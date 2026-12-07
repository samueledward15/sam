import type { Metadata } from "next";
import Link from "next/link";
import { SectionShell } from "@/components/SectionShell";

export const metadata: Metadata = {
  title: "About",
  description: "Samuel Edward — mechanical engineer, teacher and builder from Alexandria, Egypt.",
};

const HATS = [
  {
    title: "Engineer",
    line: "By training.",
    body: "Mechanical engineer at Orascom Development in El-Gouna, supervising 8 workshops and about 30 technicians. I designed the full water and drainage network for the El Gabal workers' housing in AutoCAD, with AI connected to it.",
    href: "/engineering",
  },
  {
    title: "Teacher",
    line: "By heart.",
    body: "Ten years of teaching: physics, chemistry and maths tutoring, church classes, a free financial literacy course, BeOoiniy for school kids, and Comnt Academy, interactive science lessons in Egyptian Arabic.",
    href: "/teaching",
  },
  {
    title: "Builder",
    line: "By habit.",
    body: "Brands, apps and content: Z-Youtubian, Siraj, Comnt, Siou, the Clerical College study app and Samwill. If it can be made simpler, I'll try to build it.",
    href: "/brands",
  },
];

const TIMELINE: [string, string, string][] = [
  ["2026 —", "Master of Theology (MTh), Church History", "Coptic Orthodox Theological College of Alexandria · expected 2028"],
  ["2026 —", "Financial literacy course", "Designed and taught it online; lectures on YouTube"],
  ["2025 —", "Mechanical Engineer, Construction", "Orascom Development · El-Gouna"],
  ["2024 — 2025", "Mechanical Engineer, Maintenance", "SB El-Badramany · 6th of October"],
  ["2022 —", "Private tutor", "Science, physics, chemistry and maths"],
  ["2020 —", "Founder, BeOoiniy", "Free digital-skills program for school students"],
  ["2019 — 2024", "B.Sc. Mechanical Engineering", "Alexandria University"],
];

export default function About() {
  return (
    <SectionShell part="00" title="About Sam" kicker="The person at the desk" piece="/desk/sam.webp">
      <div className="flex flex-col gap-14">
        {/* intro */}
        <div className="flex max-w-[68ch] flex-col gap-4 text-[19px] leading-[1.65] text-ink-soft md:text-[21px]">
          <p>
            <b className="text-ink">I&apos;m Samuel Edward</b>, from Alexandria. I make hard things simple: a water network that has to work
            on site, a physics idea a 16-year-old has to get, money habits nobody taught us, a brand that has to be clear in one look.
          </p>
          <p>Everything I do sits on one desk. This is the short version.</p>
        </div>

        {/* three hats */}
        <ul className="grid gap-4 md:grid-cols-3">
          {HATS.map((h) => (
            <li key={h.title}>
              <Link href={h.href} className="group flex h-full flex-col gap-3 rounded-[24px] border-[1.5px] border-ink bg-paper p-6 transition-colors hover:bg-white">
                <p className="font-display text-[30px] font-extrabold leading-none tracking-[-1px]">
                  {h.title}<span className="text-lamp">.</span>
                </p>
                <p className="font-mono text-[12px] font-semibold tracking-[1.5px] text-denim">{h.line.toUpperCase()}</p>
                <p className="text-[16px] leading-[1.6] text-ink-soft">{h.body}</p>
                <span className="mt-auto pt-2 font-bold text-denim group-hover:text-ink">See the work →</span>
              </Link>
            </li>
          ))}
        </ul>

        {/* timeline */}
        <section>
          <h2 className="mb-5 font-mono text-[13px] font-semibold tracking-[1.5px] text-muted">TIMELINE</h2>
          <ol className="border-t-[1.5px] border-ink">
            {TIMELINE.map(([when, what, where]) => (
              <li key={what} className="grid gap-1 border-b border-ink/15 py-4 md:grid-cols-[140px_1fr] md:gap-6">
                <span className="font-mono text-[13px] font-semibold text-denim">{when}</span>
                <span>
                  <b className="text-[17px]">{what}</b>
                  <span className="block text-[15px] text-muted">{where}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        {/* contact */}
        <section className="flex flex-col items-start gap-5 rounded-[24px] bg-ink p-8 text-white md:flex-row md:items-center md:justify-between md:p-10">
          <div>
            <p className="font-display text-[30px] font-extrabold leading-tight tracking-[-1px] md:text-[38px]">
              Got something hard? <span className="text-lamp">Let&apos;s make it simple.</span>
            </p>
            <p className="mt-2 text-white/75">Engineering roles, teaching, or a project you want built.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="mailto:samueledward.sea@gmail.com" className="inline-flex h-[52px] items-center rounded-full bg-lamp px-6 font-bold text-ink hover:bg-white">Email me</a>
            <Link href="/cv" className="inline-flex h-[52px] items-center rounded-full border-[1.5px] border-white px-6 font-bold hover:bg-white hover:text-ink">CV</Link>
          </div>
        </section>
      </div>
    </SectionShell>
  );
}
