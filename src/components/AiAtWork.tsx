import Image from "next/image";
import { SectionShell } from "./SectionShell";

// "AI at work": the tools built for the water stations department.
// Every demo in /public/demos and every screenshot uses invented data only. Never put company data here.

type Tool = { id: string; title: string; kind: string; img: string; alt: string; demo: string; rows: [string, string][]; before: string; now: string; state: string; steps: [string, string][] };

const tools: Tool[] = [
  {
    id: "A", title: "Procurement assistant", kind: "Matching, no AI model", img: "procurement", demo: "/demos/procurement.html",
    alt: "The order screen: each requested item with its Oracle code and status",
    before: "About an hour waiting for a code", now: "1 to 2 minutes, my estimate", state: "First version used at work",
    steps: [
      ["a1", "Paste the list, or upload the Excel file. Arabic and English can be mixed."],
      ["a2", "Check the codes. Press Choose only where one item has more than one code."],
      ["a3", "Download the order with its codes. Items with no code go to a ready sheet."],
    ],
    rows: [
      ["Problem", "Finding an Oracle item code meant waiting for the storekeeper, about an hour each time."],
      ["What I built", "Paste an order in Arabic or English and get the codes, the repeated lines, and a ready sheet for items that have no code yet."],
      ["Result", "The first version cut the wait to 1 to 2 minutes, by my own estimate. In a test of 1,000 items searched by their own English description, the right item came first 97.8% of the time."],
      ["What I learned", "The hard part is naming. 4 inch, DN100 and the Arabic name are one valve. Clear rules solved it, so I left the AI model out."],
    ],
  },
  {
    id: "B", title: "Workshop follow-up", kind: "Records and rules", img: "workshops", demo: "/demos/workshops.html",
    alt: "The today screen: each workshop, its jobs, and what needs follow-up",
    before: "Paper, WhatsApp and calls", now: "One screen for the day", state: "Earlier version used at work",
    steps: [
      ["b1", "Give the whole workshop its job in one choice, then change only the exceptions."],
      ["b2", "Open a job and update it. A stopped job needs a reason."],
      ["b3", "Read the day, then copy its summary and send it."],
    ],
    rows: [
      ["Problem", "I supervise 8 workshops and about 30 technicians. Follow-up ran on paper, WhatsApp and calls."],
      ["What I built", "One screen for who works where today, which jobs are late or stopped, and why. A job cannot be stopped without a reason."],
      ["Result", "A colleague and I used the earlier version at work. This rebuild is new and not measured yet."],
      ["What I learned", "A tracker lives or dies on daily entry, so assigning a whole workshop takes one choice."],
    ],
  },
  {
    id: "C", title: "Monthly P&L reader", kind: "Rules and arithmetic", img: "finance-demo", demo: "/demos/hub.html#fin",
    alt: "The finance screen: revenue, cost and profit for a month, with the reasons for the change",
    before: "Hundreds of lines to read", now: "A few sentences with the reason", state: "New, not used in a review yet",
    steps: [
      ["c1", "Add the P&L workbook. The demo already has one loaded."],
      ["c2", "Pick the month, the department and what to compare with."],
      ["c3", "Read what changed, the largest cause and any unusual cost."],
    ],
    rows: [
      ["Problem", "A monthly P&L workbook shows hundreds of lines, but not what changed or why."],
      ["What I built", "Open the workbook and read the month in a few sentences: what moved the profit, which department loses money, and which cost is unusual."],
      ["Result", "It checks that every total matches its lines before it says anything. New, and not used in a monthly review yet."],
      ["What I learned", "Nobody should have to trust a sentence about money. Each one comes from a fixed rule, so its numbers can be traced."],
    ],
  },
  {
    id: "D", title: "Ask the handbook", kind: "Retrieval, no AI model", img: "handbook", demo: "/demos/hub.html#book",
    alt: "The handbook screen: a question, the matching entries and their pages",
    before: "Searching the pages by hand", now: "The exact text and its page", state: "New, tested on 22 questions",
    steps: [
      ["d1", "Ask in English or Arabic, in your own words."],
      ["d2", "Read the text as written, with its section and page."],
      ["d3", "If there is no direct answer, it says so and shows the closest entries."],
    ],
    rows: [
      ["Problem", "The answer is in the networks handbook, but finding the right table takes time, and the question is often in Arabic while the text is in English."],
      ["What I built", "Ask in either language. It shows the text exactly as written, with its section and page, and says so when it finds no direct answer."],
      ["Result", "On 22 new questions, the right entry was among the four shown 21 times, and first 14 times. It wrongly answered 1 of 4 questions that the handbook does not cover."],
      ["What I learned", "For a design standard, the exact text beats a smooth answer. Next I want to compare this with an AI model."],
    ],
  },
];

const next: [string, string][] = [
  ["Quotation comparison", "Reads supplier quotations into one table and flags what is missing, before anyone decides."],
  ["WhatsApp to job update", "Turns a site message into a suggested update. A person confirms it."],
];

const button = "inline-flex h-11 items-center justify-center rounded-full bg-denim px-5 font-bold text-white hover:bg-ink";

export function AiAtWork() {
  return (
    <SectionShell part="01" title="AI at work" kicker="Water stations, El Gouna" piece="/desk/laptop.webp" back={{ href: "/engineering", label: "BACK TO ENGINEERING" }}>
      <p className="max-w-[62ch] text-[18px] leading-relaxed text-ink-soft md:text-[21px]">
        I am a mechanical engineer at Orascom Development in El Gouna. When something in my department is slow, I build a tool for it with AI. Each one below says how far it has been used.
      </p>
      <a href="/demos/hub.html" target="_blank" rel="noopener" className={`${button} mt-7`}>Open all four in one place ↗</a>

      <ul className="mt-10 border-t-[1.5px] border-ink" aria-label="The four tools at a glance">
        <li aria-hidden="true" className="hidden grid-cols-[1.1fr_1.2fr_1.2fr_1fr] gap-6 border-b border-line py-3 font-mono text-[12px] font-semibold tracking-[1px] text-muted md:grid">
          <span>TOOL</span><span>BEFORE</span><span>NOW</span><span>USED SO FAR</span>
        </li>
        {tools.map((t) => (
          <li key={t.id} className="border-b border-line">
            <a href={`#tool-${t.id.toLowerCase()}`} className="group grid gap-x-6 gap-y-1 py-4 text-[16px] leading-snug text-ink-soft md:grid-cols-[1.1fr_1.2fr_1.2fr_1fr]">
              <b className="text-[18px] text-ink underline-offset-4 group-hover:underline">{t.title}</b>
              <span><span className="font-semibold md:hidden">Before: </span>{t.before}</span>
              <span><span className="font-semibold md:hidden">Now: </span>{t.now}</span>
              <span className="text-[15px] text-muted">{t.state}</span>
            </a>
          </li>
        ))}
      </ul>

      {tools.map((t) => (
        <article key={t.id} id={`tool-${t.id.toLowerCase()}`} className="mt-12 grid scroll-mt-6 items-start gap-7 border-t-[1.5px] border-ink pt-12 lg:grid-cols-[1.12fr_1fr] lg:gap-11">
          <div className="overflow-hidden rounded-[22px] border-[1.5px] border-ink ">
            <Image src={`/work/ai/${t.img}.jpg`} alt={t.alt} width={1500} height={1125} sizes="(min-width: 1024px) 50vw, 100vw" className="block h-auto w-full" />
          </div>
          <div>
            <p className="font-mono text-[13px] font-semibold tracking-[1px] text-denim">{t.id} · {t.kind.toUpperCase()}</p>
            <h2 className="mb-4 mt-2 font-display text-[28px] font-extrabold leading-[1.1] tracking-[-1px] md:text-[34px]">{t.title}</h2>
            <dl>
              {t.rows.map(([k, v]) => (
                <div key={k} className="border-t border-line py-3.5">
                  <dt className="font-bold">{k}</dt>
                  <dd className="mt-1 text-[16.5px] leading-relaxed text-ink-soft">{v}</dd>
                </div>
              ))}
            </dl>
            <a href={t.demo} target="_blank" rel="noopener" aria-label={`Open the ${t.title} demo`} className={`${button} mt-4`}>Open the demo ↗</a>
          </div>
          <section className="lg:col-span-2" aria-label={`How to use the ${t.title}`}>
            <h3 className="font-display text-[22px] font-extrabold tracking-[-0.5px]">How to use it</h3>
            <ol className="mt-4 grid gap-6 md:grid-cols-3">
              {t.steps.map(([img, text], i) => (
                <li key={img} className="flex flex-col gap-3">
                  <Image src={`/work/ai/guide/${img}.jpg`} alt="" width={1100} height={825} sizes="(min-width: 768px) 30vw, 100vw" className="block h-auto w-full rounded-[16px] border-[1.5px] border-ink" />
                  <p className="flex gap-3 text-[16px] leading-snug text-ink-soft"><b className="font-display text-[22px] leading-none text-denim">{i + 1}</b><span>{text}</span></p>
                </li>
              ))}
            </ol>
          </section>
        </article>
      ))}

      <section className="mt-14 border-t-[1.5px] border-ink pt-10">
        <h2 className="font-display text-[28px] font-extrabold tracking-[-1px] md:text-[34px]">Next on the desk</h2>
        <ul className="mt-3">
          {next.map(([k, v]) => (
            <li key={k} className="grid gap-x-10 gap-y-1 border-t border-line py-4 text-[16.5px] leading-relaxed text-ink-soft first:border-t-0 md:grid-cols-[1fr_1.7fr]">
              <b className="text-[18px] text-ink">{k}</b><span>{v}</span>
            </li>
          ))}
        </ul>
      </section>
      <p className="mt-8 max-w-[70ch] text-[15px] leading-relaxed text-muted">Every name, code and number inside the demos is invented. No company records are shown.</p>
    </SectionShell>
  );
}
