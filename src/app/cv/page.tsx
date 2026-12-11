import type { Metadata } from "next";
import Link from "next/link";
import { certificates } from "@/content/certificates";

export const metadata: Metadata = { title: "CV", description: "Samuel Edward — Mechanical Engineer, Engineering Educator & Technical Trainer." };

// Fast Lane: no animation, no desk. Recruiters get everything in one scroll.
// Source of truth: the two PDFs in /public/cv (updated Dec 2026).

type Item = { when: string; role: string; where: string; points?: string[] };

const industry: Item[] = [
  {
    when: "Sep 2025 — Present", role: "Mechanical Engineer, Construction Department", where: "Orascom Development · El-Gouna",
    points: [
      "Supervise 8 technical workshops (mechanical, welding, electrical, RAC, painting) with ~30 technicians.",
      "Built the department's first maintenance documentation system and job archive.",
      "Prepare technical reports, maintenance documents and work plans; liaise with Egyptian and multinational clients.",
    ],
  },
  {
    when: "Sep 2024 — May 2025", role: "Mechanical Engineer, Maintenance Department", where: "SB El-Badramany · 6th of October",
    points: ["Preventive and corrective maintenance on heavy equipment, automotive systems and turbomachinery."],
  },
];

const teaching: Item[] = [
  { when: "Mar 2026 — Present", role: "Instructor & Course Designer, Financial Literacy", where: "Online · Microsoft Teams", points: ["Designed the curriculum; live sessions for ~20 students, recordings published on YouTube."] },
  { when: "2020 — Present", role: "Founder & Lead Trainer, BeOoiniy Digital Skills Program", where: "Volunteer · Alexandria", points: ["PowerPoint, Word, Canva, Photoshop, Illustrator, CapCut and Premiere Pro for school students."] },
  { when: "2022 — Present", role: "Private Tutor — Science, Physics, Chemistry & Mathematics", where: "Alexandria", points: ["Grade 9 science and Grades 10–11 physics, chemistry and mathematics."] },
  { when: "2020 — 2025", role: "Computer Literacy Trainer", where: "Catch Your Dream · Volunteer" },
];

const education: Item[] = [
  {
    when: "2019 — 2024", role: "B.Sc. Mechanical Engineering", where: "Alexandria University",
    points: ["Graduation project: Piezoelectric Energy Harvesting for Pacemaker Powering — led the COMSOL Multiphysics simulations."],
  },
  { when: "2026 — 2028 (expected)", role: "Master of Theology (MTh), Church History", where: "Coptic Orthodox Theological College of Alexandria" },
];

function Block({ title, items }: { title: string; items: Item[] }) {
  return (
    <section className="border-t-[1.5px] border-ink py-8">
      <h2 className="mb-5 font-mono text-[13px] font-semibold tracking-[1.5px] text-muted">{title}</h2>
      <ol className="flex flex-col gap-6">
        {items.map((e) => (
          <li key={e.role} className="grid gap-1 md:grid-cols-[190px_1fr] md:gap-6">
            <span className="font-mono text-[13px] text-muted">{e.when}</span>
            <div>
              <p className="text-[18px] font-bold leading-snug">{e.role}</p>
              <p className="text-ink-soft">{e.where}</p>
              {e.points && (
                <ul className="mt-2 flex list-disc flex-col gap-1 pl-5 text-[15px] leading-relaxed text-ink-soft">
                  {e.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function CV() {
  return (
    <main className="mx-auto w-full max-w-[860px] px-5 py-10 md:py-16">
      <Link href="/" className="font-mono text-[13px] font-semibold text-denim hover:text-ink">← sam.</Link>

      <header className="mt-8 flex flex-col gap-3 pb-8">
        <h1 className="font-display text-[48px] font-extrabold leading-none tracking-[-1.5px]">Samuel Edward</h1>
        <p className="text-[19px] text-ink-soft">Mechanical Engineer · Engineering Educator & Technical Trainer · Alexandria, Egypt</p>
        <p className="flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
          <a href="mailto:samuel@samueledward.com" className="font-semibold text-denim underline-offset-4 hover:underline">samuel@samueledward.com</a>
          <a href="https://www.linkedin.com/in/samueledward/" className="font-semibold text-denim underline-offset-4 hover:underline">LinkedIn</a>
        </p>
        <p className="mt-2 max-w-[68ch] text-[16px] leading-relaxed text-ink-soft">
          Mechanical engineer with 2+ years in industrial maintenance and construction, currently supervising 8 workshops
          and ~30 technicians at Orascom Development — and 6+ years of teaching, from STEM tutoring to founding a youth
          digital-skills program and designing an online course.
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          <a href="/cv/Samuel_Edward_CV_Mechanical.pdf" download className="inline-flex h-11 items-center rounded-full bg-denim px-5 font-bold text-white hover:bg-ink">Engineering CV (PDF)</a>
          <a href="/cv/Samuel_Edward_CV_Teaching.pdf" download className="inline-flex h-11 items-center rounded-full border-[1.5px] border-ink px-5 font-bold hover:bg-white">Teaching CV (PDF)</a>
        </div>
      </header>

      <Block title="INDUSTRY EXPERIENCE" items={industry} />
      <Block title="TEACHING & TRAINING" items={teaching} />
      <Block title="EDUCATION" items={education} />

      <section className="border-t-[1.5px] border-ink py-8">
        <h2 className="mb-5 font-mono text-[13px] font-semibold tracking-[1.5px] text-muted">SKILLS</h2>
        <dl className="grid gap-4 text-[15px] leading-relaxed md:grid-cols-[190px_1fr] md:gap-x-6">
          <dt className="font-bold">Engineering</dt>
          <dd className="text-ink-soft">Advanced: Automation Studio, FESTO · Intermediate: COMSOL Multiphysics, MATLAB & Simulink, AutoCAD, SOLIDWORKS</dd>
          <dt className="font-bold">Can teach</dt>
          <dd className="text-ink-soft">Fluid Mechanics, Fluid Power, Thermodynamics, Heat Transfer, Mechanical Design, Engineering Drawing, IC Engines, Vibrations, Automatic Control</dd>
          <dt className="font-bold">Languages</dt>
          <dd className="text-ink-soft">Arabic (native) · English B2 (British Council EnglishScore) · German A1</dd>
        </dl>
      </section>

      <section id="certificates" className="scroll-mt-6 border-t-[1.5px] border-ink py-8">
        <h2 className="mb-5 font-mono text-[13px] font-semibold tracking-[1.5px] text-muted">CERTIFICATES</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {certificates.map((g) => (
            <div key={g.title} className="rounded-[22px] border-[1.5px] border-ink/15 bg-white/60 p-5">
              <h3 className="mb-3 font-display text-[20px] font-extrabold">{g.title}</h3>
              <ul className="flex flex-col gap-2.5">
                {g.certs.map((c) => (
                  <li key={c.name} className="flex flex-col">
                    <span className="text-[15px] font-semibold leading-snug">{c.name}</span>
                    <span className="font-mono text-[12px] text-muted">{[c.issuer, c.year].filter(Boolean).join(" · ")}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
