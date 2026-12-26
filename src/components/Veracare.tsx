import Image from "next/image";
import { SectionShell } from "./SectionShell";

// Veracare: client work, shown as an MVP. When the final version ships, update `specs`, the status
// box and the screenshots in /public/work/veracare. Every name and number in the screens is sample data.

type Shot = { img: string; title: string; line: string; alt: string };

const specs: [string, string][] = [
  ["Type", "Mobile app, client work"],
  ["Role", "Designer, with some AI-assisted code"],
  ["Market", "Jordan"],
  ["Languages", "Arabic and English"],
];

const main: Shot[] = [
  { img: "home-en", title: "Find care nearby", line: "Offers first, then every service one tap away: hospitals, labs, pharmacies, clinics and more.", alt: "Home screen with search, the latest offers and a grid of medical services" },
  { img: "card-en", title: "Show the card", line: "The membership is a QR code. The member shows it at the desk and gets the discount.", alt: "Membership card screen with a QR code, member number and upcoming appointments" },
  { img: "dash-en", title: "The partner's side", line: "Hospitals and clinics scan the card, then follow their visits, offers and ratings.", alt: "Partner dashboard with visits, QR scans, member discounts and rating for the day" },
];

const more: Shot[] = [
  { img: "welcome", title: "Welcome", line: "What the app does, in one picture.", alt: "Arabic welcome screen with the Veracare logo inside a ring of medical services" },
  { img: "home-ar", title: "Arabic first", line: "Designed right to left, then mirrored for English.", alt: "The home screen in Arabic, laid out right to left" },
  { img: "home-dark", title: "Dark mode", line: "The same screen, for tired eyes.", alt: "The Arabic home screen in dark mode" },
];

const decisions: [string, string][] = [
  ["One colour means savings", "Teal is kept for discounts, money saved and good news, so it is easy to spot."],
  ["Status is written, not only coloured", "Active, confirmed, under review: the word is always there."],
  ["Offers are reviewed before they go live", "A partner sends an offer, and an admin approves it or returns it with a reason."],
  ["One design system behind every screen", "Colours, type, spacing and components are shared by the member app, the partner portal and the admin panel."],
];

function Phones({ shots, eager }: { shots: Shot[]; eager?: boolean }) {
  // Phone: swipe sideways, so each screen stays big enough to read. From md up: three in a row.
  return (
    <ul tabIndex={0} aria-label="App screens" className="-mx-8 flex snap-x snap-mandatory scroll-px-8 gap-5 overflow-x-auto px-8 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 lg:gap-12">
      {shots.map((s) => (
        <li key={s.img} className="w-[72%] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none">
          <Image
            src={`/work/veracare/${s.img}.webp`} alt={s.alt} width={804} height={1748} loading={eager ? "eager" : "lazy"}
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

export function Veracare() {
  return (
    <SectionShell part="04" title="Veracare" kicker="Apps" back={{ href: "/apps", label: "BACK TO APPS" }}>
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_340px] lg:gap-14">
        <div>
          <p className="max-w-[56ch] text-[18px] leading-relaxed text-ink-soft md:text-[21px]">
            Veracare is a medical discount card that lives on your phone. Members in Jordan find a hospital, clinic, lab or pharmacy, show a QR code, and pay less. The partners get their own portal to scan cards and manage offers.
          </p>
          <div className="mt-7 max-w-[56ch] rounded-[22px] bg-blueprint p-5 md:p-6">
            <p className="font-bold">This is the MVP</p>
            <p className="mt-1 text-[16.5px] leading-relaxed text-ink-soft">The main screens are designed and clickable, and we are still building. This page will be updated when the full version is ready.</p>
          </div>
        </div>
        <dl className="overflow-hidden rounded-[22px] border-[1.5px] border-ink font-mono text-[13px]">
          {specs.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[104px_1fr] border-b-[1.5px] border-ink last:border-b-0">
              <dt className="border-r-[1.5px] border-ink px-3 py-2.5 font-semibold text-muted">{k.toUpperCase()}</dt>
              <dd className="px-3 py-2.5">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <section className="mt-14 border-t-[1.5px] border-ink pt-10">
        <h2 className={`${h2} mb-8`}>From search to discount</h2>
        <Phones shots={main} eager />
      </section>

      <section className="mt-14 border-t-[1.5px] border-ink pt-10">
        <h2 className={h2}>Design decisions</h2>
        <ul className="mt-3">
          {decisions.map(([k, v]) => (
            <li key={k} className="grid gap-x-10 gap-y-1 border-t border-line py-4 text-[16.5px] leading-relaxed text-ink-soft first:border-t-0 md:grid-cols-[1fr_1.4fr]">
              <b className="text-[18px] text-ink">{k}</b><span>{v}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14 border-t-[1.5px] border-ink pt-10">
        <h2 className={`${h2} mb-8`}>Two languages, two themes</h2>
        <Phones shots={more} />
      </section>
      <p className="mt-10 max-w-[70ch] text-[15px] leading-relaxed text-muted">Veracare belongs to its owner and is shown here as client work. Every member, partner and number in the screens is sample data.</p>
    </SectionShell>
  );
}
