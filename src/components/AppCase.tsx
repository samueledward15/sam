import Image from "next/image";
import type { AppCaseData, Shot } from "@/content/apps";
import { SectionShell } from "./SectionShell";

// One layout for every app: what it is, its status, the screens, then a few notes. Content: src/content/apps.ts

function Phones({ slug, shots, eager }: { slug: string; shots: Shot[]; eager?: boolean }) {
  // Phone: swipe sideways, so each screen stays big enough to read. From md up: three in a row.
  return (
    <ul tabIndex={0} aria-label="App screens" className="-mx-8 flex snap-x snap-mandatory scroll-px-8 gap-5 overflow-x-auto px-8 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 lg:gap-12">
      {shots.map((s) => (
        <li key={s.img} className="w-[72%] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none">
          <Image
            src={`/work/${slug}/${s.img}.webp`} alt={s.alt} width={804} height={1748} loading={eager ? "eager" : "lazy"}
            sizes="(min-width: 768px) 30vw, 72vw" className="block h-auto w-full rounded-[30px] border-[1.5px] border-ink lg:rounded-[40px]"
          />
          <h3 className="mt-5 text-[19px] font-bold">{s.title}</h3>
          <p className="mt-1 text-[16px] leading-relaxed text-ink-soft">{s.line}</p>
        </li>
      ))}
    </ul>
  );
}

const h2 = "font-display text-[28px] font-extrabold leading-[1.1] tracking-[-1px] md:text-[34px]";
const block = "mt-14 border-t-[1.5px] border-ink pt-10";

export function AppCase({ slug, app }: { slug: string; app: AppCaseData }) {
  const { status, screens, notes, more } = app;
  return (
    <SectionShell part="04" title={app.title} kicker="Apps" back={{ href: "/apps", label: "BACK TO APPS" }}>
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_340px] lg:gap-14">
        <div>
          <p className="max-w-[56ch] text-[18px] leading-relaxed text-ink-soft md:text-[21px]">{app.intro}</p>
          <div className="mt-7 max-w-[56ch] rounded-[22px] bg-blueprint p-5 md:p-6">
            <p className="font-bold">{status.title}</p>
            <p className="mt-1 text-[16.5px] leading-relaxed text-ink-soft">{status.line}</p>
            {status.link && (
              <a href={status.link.url} target="_blank" rel="noopener" className="mt-4 inline-flex h-11 items-center justify-center rounded-full bg-denim px-5 font-bold text-white hover:bg-ink">{status.link.label} ↗</a>
            )}
          </div>
        </div>
        <dl className="overflow-hidden rounded-[22px] border-[1.5px] border-ink font-mono text-[13px]">
          {app.specs.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[104px_1fr] border-b-[1.5px] border-ink last:border-b-0">
              <dt className="border-r-[1.5px] border-ink px-3 py-2.5 font-semibold text-muted">{k.toUpperCase()}</dt>
              <dd className="px-3 py-2.5">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <section className={block}>
        <h2 className={`${h2} mb-8`}>{screens.heading}</h2>
        <Phones slug={slug} shots={screens.shots} eager />
      </section>

      <section className={block}>
        <h2 className={h2}>{notes.heading}</h2>
        <ul className="mt-3">
          {notes.rows.map(([k, v]) => (
            <li key={k} className="grid gap-x-10 gap-y-1 border-t border-line py-4 text-[16.5px] leading-relaxed text-ink-soft first:border-t-0 md:grid-cols-[1fr_1.4fr]">
              <b className="text-[18px] text-ink">{k}</b><span>{v}</span>
            </li>
          ))}
        </ul>
      </section>

      {more && (
        <section className={block}>
          <h2 className={`${h2} mb-8`}>{more.heading}</h2>
          <Phones slug={slug} shots={more.shots} />
        </section>
      )}
      <p className="mt-10 max-w-[70ch] text-[15px] leading-relaxed text-muted">{app.footnote}</p>
    </SectionShell>
  );
}
