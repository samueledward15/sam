import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "CV", description: "Samuel Edward — Mechanical Engineer and educator." };

// Fast Lane: no animation, no desk. Recruiters get everything in one scroll.
const experience = [
  { when: "Sep 2025 — now", role: "Mechanical Engineer, Construction", where: "Orascom Development · El Gouna", note: "Supervising ~30 technicians across 8 workshops; quantity surveying, requisitions, subcontractor review; water networks with pumps and lift stations." },
  { when: "Sep 2024 — May 2025", role: "Mechanical Engineer, Maintenance", where: "SB El-Badramany", note: "" },
  { when: "2016 — now", role: "Educator", where: "Tutoring, training, online courses", note: "Physics, chemistry and math tutoring; digital-skills program BeOoiniy (since 2020); Financial Literacy course (since 2026)." },
];

export default function CV() {
  return (
    <main className="mx-auto w-full max-w-[860px] bg-paper px-5 py-10 md:py-16">
      <Link href="/" className="font-mono text-[13px] font-semibold text-denim hover:text-ink">← sam.</Link>
      <header className="mt-8 flex flex-col gap-3 border-b-[1.5px] border-ink pb-8">
        <h1 className="font-display text-[48px] font-extrabold leading-none tracking-[-1.5px]">Samuel Edward</h1>
        <p className="text-[19px] text-ink-soft">Mechanical Engineer · Educator · Alexandria, Egypt</p>
        <div className="mt-2 flex flex-wrap gap-3">
          <span className="inline-flex h-11 items-center rounded-full bg-[#C9D3DE] px-5 font-bold text-ink-soft" aria-disabled="true">PDF — coming soon</span>
        </div>
      </header>

      <section className="py-8">
        <h2 className="mb-5 font-mono text-[13px] font-semibold tracking-[1.5px] text-muted">EXPERIENCE</h2>
        <ol className="flex flex-col gap-6">
          {experience.map((e) => (
            <li key={e.role} className="grid gap-1 md:grid-cols-[190px_1fr] md:gap-6">
              <span className="font-mono text-[13px] text-muted">{e.when}</span>
              <div>
                <p className="text-[18px] font-bold">{e.role}</p>
                <p className="text-ink-soft">{e.where}</p>
                {e.note && <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{e.note}</p>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t-[1.5px] border-ink py-8">
        <h2 className="mb-5 font-mono text-[13px] font-semibold tracking-[1.5px] text-muted">EDUCATION</h2>
        <div className="grid gap-1 md:grid-cols-[190px_1fr] md:gap-6">
          <span className="font-mono text-[13px] text-muted">2019 — 2024</span>
          <div>
            <p className="text-[18px] font-bold">B.Sc. Mechanical Engineering (Mechanical Power)</p>
            <p className="text-ink-soft">Alexandria University</p>
          </div>
        </div>
      </section>
    </main>
  );
}
