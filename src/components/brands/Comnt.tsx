import Link from "next/link";
import { Baloo_Bhaijaan_2, DM_Sans, IBM_Plex_Sans_Arabic, Lalezar } from "next/font/google";
import { ART } from "./comnt-art";
import { SocialIcons, type Social } from "./SocialIcons";
import { comntCatalog, HUB, type ComntItem } from "@/lib/comnt";

// Comnt Academy, drawn in its own system: paper page, navy ink, mint accent,
// flat shapes with a 3px navy outline, no gradients, no shadows. The mint-leaf comment mark is the face.
const poster = Lalezar({ subsets: ["arabic", "latin"], weight: "400", variable: "--cm-poster" });
const brand = Baloo_Bhaijaan_2({ subsets: ["arabic", "latin"], weight: ["700", "800"], variable: "--cm-brand" });
const bodyEn = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700", "800"], variable: "--cm-body" });
const bodyAr = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "700"], variable: "--cm-arabic" });

const NAVY = "#22375C";
const BG: Record<string, string> = { sky: "#AECBEA", mint: "#7BB526", salmon: "#EF8575", navy: "#22375C", cream: "#F3EAD7" };
const SOCIAL_ORDER: Social[] = ["youtube", "facebook", "instagram", "tiktok"];
// Official accounts (from linktr.ee/comnt.academy); the hub catalog's own contact links win when filled.
const SOCIAL_FALLBACK: Record<Social, string> = {
  youtube: "https://youtube.com/@comnt.academy",
  facebook: "https://facebook.com/comnt.academy",
  instagram: "https://instagram.com/comnt.academy",
  tiktok: "https://tiktok.com/@comnt.academy",
  pinterest: "",
};

// Totals across the live apps, by kind (lessons, labs, games).
function totals(items: ComntItem[]) {
  const live = items.filter((i) => i.status === "live");
  const sum: Record<string, { n: number; ar: string }> = {};
  for (const it of live) for (const s of it.stats) sum[s.en] = { n: (sum[s.en]?.n ?? 0) + s.n, ar: s.ar };
  return { apps: live.length, kinds: ["lessons", "labs", "games"].filter((k) => sum[k]).map((k) => ({ en: k, ...sum[k] })) };
}

function AppCard({ item }: { item: ComntItem }) {
  const soon = item.status !== "live";
  const inner = (
    <>
      <div className="cm-art relative grid h-[158px] place-items-center border-b-[3px]" style={{ background: BG[item.color] ?? BG.cream, borderColor: NAVY }}>
        <div className="h-full w-full [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: ART[item.art] ?? "" }} />
        <span className="cm-chip absolute start-3 top-3">{item.level.ar}</span>
        {soon && <span className="cm-chip absolute end-3 top-3">قريبًا</span>}
      </div>
      <div className="flex flex-1 flex-col gap-2.5 px-5 pb-5 pt-4">
        <h3 className="cm-brand text-[22px] font-extrabold leading-[1.15]" dir="auto">{item.title.ar}</h3>
        <p className="text-[15px] font-bold text-[#347403]" dir="auto">{item.unit.ar}</p>
        <p className="text-[15px] leading-[1.7] text-[#4A5D80]" dir="auto">{item.blurb.ar}</p>
        {item.stats.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-1.5 pt-1.5">
            {item.stats.map((s) => (
              <span key={s.en} className="cm-chip">{s.n} {s.ar}</span>
            ))}
          </div>
        )}
      </div>
    </>
  );
  const cls = `cm-card flex flex-col overflow-hidden rounded-[28px] border-[3px] bg-white ${soon ? "border-dashed opacity-80" : "transition-transform hover:-translate-y-[3px]"}`;
  return soon ? (
    <div className={cls} style={{ borderColor: NAVY }}>{inner}</div>
  ) : (
    <a href={item.url} target="_blank" rel="noopener noreferrer" className={cls} style={{ borderColor: NAVY }}>{inner}</a>
  );
}

export async function ComntPage() {
  const cat = await comntCatalog();
  const { apps, kinds } = totals(cat.items);
  const items = [...cat.items].sort((a, b) => (a.status === b.status ? 0 : a.status === "live" ? -1 : 1));
  const socials = Object.fromEntries(SOCIAL_ORDER.map((k) => [k, cat.contact?.[k] || SOCIAL_FALLBACK[k]])) as Record<Social, string>;

  return (
    <div lang="ar" dir="rtl" className={`${poster.variable} ${brand.variable} ${bodyEn.variable} ${bodyAr.variable} cm`}>
      {/* HERO */}
      <section className="px-5 pb-12 pt-10 md:px-16 md:pt-16">
        <div className="mx-auto grid max-w-[1100px] items-center gap-8 md:grid-cols-[1fr_300px]">
          <div className="flex flex-col items-center gap-5 text-center md:items-start md:text-right">
            <img src="/brands/comnt/logo.svg" alt="Comnt — كومنت" className="h-[64px] w-auto md:h-[76px]" />
            <span className="cm-chip cm-chip-mint">أكاديمية · دروس ومعامل وألعاب</span>
            <h1 className="cm-poster text-[44px] leading-[1.15] md:text-[64px]">العلوم بالعامية،<br />وتتحرك قدامك.</h1>
            <p className="max-w-[46ch] text-[18px] leading-[1.8] text-[#4A5D80]">
              Comnt مجموعة تطبيقات تفاعلية للفيزياء والأحياء والاستاتيكا: شرح بالعامية، وتجارب تلعب فيها بإيدك، وفخ الامتحان متقال في كل درس. ببلاش.
            </p>
            <div className="flex flex-wrap justify-center gap-3 md:justify-start">
              <a href={HUB} target="_blank" rel="noopener noreferrer" className="cm-btn cm-btn-mint">ادخل الأكاديمية ←</a>
              <a href="#apps" className="cm-btn">شوف التطبيقات</a>
            </div>
            <SocialIcons links={socials} size={46} className="justify-center md:justify-start" itemClassName="border-[3px] bg-white text-[#22375C] hover:bg-[#7BB526]" itemStyle={{ borderColor: NAVY }} />
          </div>
          {/* Dr. Mint, the academy's teacher, waves the visitor in next to the CTA */}
          <figure className="cm-mint mx-auto flex flex-col items-center">
            <figcaption className="cm-bubble">أهلًا! أنا دكتور نعناع، يلا نتعلم</figcaption>
            <img src="/brands/comnt/dr-mint-wave.svg" alt="دكتور نعناع بيسلّم عليك" width={550} height={632} className="h-[230px] w-auto md:h-[360px]" />
          </figure>
        </div>
      </section>

      {/* NUMBERS */}
      <section className="border-y-[3px] bg-[#22375C] px-5 py-8 text-white md:px-16" style={{ borderColor: NAVY }}>
        <ul className="mx-auto flex max-w-[1100px] flex-wrap justify-center gap-3 md:justify-between">
          <li className="cm-stat"><b>{apps}</b> تطبيقات شغالة</li>
          {kinds.map((k) => (
            <li key={k.en} className="cm-stat"><b>{k.n}</b> {k.ar}</li>
          ))}
          <li className="cm-stat"><b>ببلاش</b> كله</li>
        </ul>
      </section>

      {/* APPS (straight from the hub's catalog) */}
      <section id="apps" className="scroll-mt-6 px-5 py-14 md:px-16">
        <div className="mx-auto max-w-[1100px]">
          <span className="cm-eyebrow">التطبيقات</span>
          <h2 className="cm-poster mt-1 text-[34px] leading-[1.2] md:text-[42px]">اختار مادتك</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((it) => <AppCard key={it.id} item={it} />)}
          </div>
        </div>
      </section>

      {/* HOW WE TEACH */}
      <section className="px-5 pb-14 md:px-16">
        <div className="mx-auto grid max-w-[1100px] items-center gap-8 rounded-[40px] border-[3px] bg-[#F0F7E1] p-6 md:grid-cols-[220px_1fr] md:p-10" style={{ borderColor: NAVY }}>
          <img src="/brands/comnt/mark.svg" alt="" className="mx-auto h-[170px] w-auto" />
          <div>
            <span className="cm-eyebrow">إزاي بنشرح</span>
            <h2 className="cm-poster mt-1 text-[32px] leading-[1.2] md:text-[40px]">الواضح الأول، والشاطر بعدين</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                ["بالعامية", "الشرح بلغتنا، والمصطلحات بالإنجليزي زي الامتحان بالظبط، ومعاها نطقها."],
                ["تجربها بإيدك", "معامل وألعاب بتتحرك قدامك، مش صور ثابتة."],
                ["فخ الامتحان", "كل درس بيقولك الغلطة اللي الكل بيقع فيها قبل ما تقع فيها."],
                ["من الحياة", "كل قانون مربوط بحاجة بتشوفها كل يوم."],
              ].map(([t, d]) => (
                <li key={t} className="rounded-[22px] border-[3px] bg-white p-4" style={{ borderColor: NAVY }}>
                  <b className="cm-brand text-[19px]">{t}</b>
                  <p className="mt-1 text-[15px] leading-[1.7] text-[#4A5D80]">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="px-5 pb-12 md:px-16">
        <div className="mx-auto grid max-w-[1100px] items-center gap-6 rounded-[40px] border-[3px] bg-[#EF8575] p-6 text-center md:grid-cols-[1fr_auto_auto] md:p-8 md:text-right" style={{ borderColor: NAVY }}>
          <div>
            <h3 className="cm-brand text-[26px] font-extrabold leading-[1.25]">كل التطبيقات في مكان واحد</h3>
            <p className="mt-1.5 text-[16px]">مفضلتك، وآخر حاجة فتحتها، وتشتغل من غير نت كمان.</p>
          </div>
          <img src="/brands/comnt/mark.svg" alt="" className="mx-auto h-[96px] w-auto" />
          <a href={HUB} target="_blank" rel="noopener noreferrer" className="cm-btn cm-btn-navy">comnt-academy ←</a>
        </div>
      </section>

      <p className="px-5 pb-8 text-center text-[14px] text-[#4A5D80]">
        من شغل <Link href="/teaching" className="font-bold text-[#22375C] underline">Sam</Link> — قسم التدريس
      </p>
    </div>
  );
}
