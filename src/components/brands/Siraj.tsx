import Link from "next/link";
import { Amiri, IBM_Plex_Sans_Arabic, Marcellus, Noto_Sans_Coptic, Reem_Kufi } from "next/font/google";
import { SIRAJ_ICONS } from "./siraj-icons";
import { SocialIcons } from "./SocialIcons";

// Siraj (سراج) — drawn in its own design system, "Papyrus" theme:
// papyrus page, umber ink for every word and outline, lapis brand, gold only as a fill,
// cinnabar used once (the Coptic name). Arched niches, frontal and symmetric, contours not shadows.
const display = Reem_Kufi({ subsets: ["arabic", "latin"], weight: ["500", "700"], variable: "--sj-display" });
const body = IBM_Plex_Sans_Arabic({ subsets: ["arabic", "latin"], weight: ["400", "500", "600"], variable: "--sj-body" });
const scripture = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--sj-scripture" });
const inscription = Marcellus({ subsets: ["latin"], weight: "400", variable: "--sj-inscription" });
const coptic = Noto_Sans_Coptic({ subsets: ["coptic"], weight: "400", variable: "--sj-coptic" });

const SOCIALS = {
  facebook: "https://www.facebook.com/sirajcoptic",
  instagram: "https://instagram.com/sirajcoptic",
  tiktok: "https://tiktok.com/@sirajcoptic",
  youtube: "https://www.youtube.com/channel/UCaQKtL1buiLzPrTql3-K2zg",
  pinterest: "https://www.pinterest.com/sirajcoptic",
};

const LINKS = {
  interest: "https://forms.gle/srT24DjZhuX558Us5",
  intro: "https://www.instagram.com/p/DfCO3JgFHGB/",
  dm: "https://ig.me/m/sirajcoptic",
  siou: "https://siou.samueledward.com",
  linktree: "https://linktr.ee/sirajcoptic",
};

// Product lines, each with its own topic pigment (edge) and tint (ground).
const LINES = [
  { icon: "line-games", ar: "ألعاب", en: "Games", hue: "#c9482c", soft: "#f8dbd1" },
  { icon: "line-workshops", ar: "ورش", en: "Workshops", hue: "#d79b2e", soft: "#f7e6bf" },
  { icon: "line-prints", ar: "مطبوعات", en: "Printables", hue: "#a65a36", soft: "#f2dfd3" },
  { icon: "line-videos", ar: "فيديوهات", en: "Videos", hue: "#2f56a6", soft: "#dce4f4" },
  { icon: "line-slides", ar: "شرائح", en: "Slides", hue: "#6a4f9c", soft: "#e3dcf1" },
  { icon: "line-apps", ar: "تطبيقات", en: "Apps", hue: "#2b93b0", soft: "#d3ecf2" },
  { icon: "line-contests", ar: "مسابقات", en: "Contests", hue: "#7d2f45", soft: "#f0d8de" },
  { icon: "line-days", ar: "أيام روحية", en: "Retreat days", hue: "#1f7a74", soft: "#d2e9e5" },
];

const INK = "#2b1d14";

function LineIcon({ name, size = 40 }: { name: string; size?: number }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {SIRAJ_ICONS[name]?.map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}

// The arched niche: pigment edge, tint ground, gold halo behind the icon.
function Niche({ hue, soft, icon, w = 104 }: { hue: string; soft: string; icon: string; w?: number }) {
  return (
    <svg viewBox="0 0 100 124" width={w} height={w * 1.24} aria-hidden>
      <path d="M5 121 V50 A45 45 0 0 1 95 50 V121 Z" fill={hue} stroke={INK} strokeWidth={2.4} />
      <path d="M18 112 V52 A32 32 0 0 1 82 52 V112 Z" fill={soft} stroke={INK} strokeWidth={2} />
      <circle cx={50} cy={64} r={23} fill="#f6e2b5" />
      <circle cx={50} cy={64} r={25.25} fill="none" stroke="#d4952a" strokeWidth={1.6} />
      <g transform="translate(28.4 42.4) scale(0.9)" fill="none" stroke={INK} strokeWidth={2.9} strokeLinecap="round" strokeLinejoin="round">
        {SIRAJ_ICONS[icon]?.map((d, i) => <path key={i} d={d} />)}
      </g>
    </svg>
  );
}

// A band of gold lozenges between ink rules — the ornament that closes a section.
function OrnamentBand() {
  return (
    <div aria-hidden className="sj-band mx-auto h-[22px] w-full max-w-[1100px]" />
  );
}

function Button({ href, children, solid }: { href: string; children: React.ReactNode; solid?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`sj-display inline-flex h-12 items-center gap-2 rounded-full border-2 px-6 text-[18px] font-bold transition-colors ${solid ? "bg-[#1f3a75] text-[#fffaf0] hover:bg-[#2b1d14]" : "bg-[#fffaf0] text-[#2b1d14] hover:bg-[#f6e2b5]"}`}
      style={{ borderColor: INK }}
    >
      {children}
    </a>
  );
}

export async function SirajPage() {
  return (
    <div lang="ar" dir="rtl" className={`${display.variable} ${body.variable} ${scripture.variable} ${inscription.variable} ${coptic.variable} sj`}>
      {/* HERO: the mark in an arch, name, tagline, bio */}
      <section className="px-5 pb-10 pt-12 md:px-16 md:pt-20">
        <div className="mx-auto grid max-w-[1100px] items-center gap-10 md:grid-cols-[1fr_340px]">
          <div className="flex flex-col gap-5 text-center md:text-right">
            <p className="sj-eyebrow text-[#6b5444]">SIRAJ · هوية قبطية</p>
            <h1 className="sj-display text-[84px] font-bold leading-[1.05] text-[#2b1d14] md:text-[112px]">سراج</h1>
            <p className="flex flex-wrap items-baseline justify-center gap-4 md:justify-start">
              <span className="sj-inscription text-[28px] tracking-[0.18em] text-[#1f3a75]">SIRAJ</span>
              <span className="sj-coptic text-[28px] text-[#a5321c]">ⲡⲓϧⲏⲃⲥ</span>
            </p>
            <p className="sj-display text-[32px] font-bold leading-tight text-[#1f3a75] md:text-[40px]">نور لجيل جديد</p>
            <p className="sj-body max-w-[50ch] text-[18px] leading-[1.8] text-[#2b1d14] md:mx-0 mx-auto">
              بنعرّف الشباب بالمسيح بأدوات عصرهم: ألعاب، ورش، فيديوهات للشباب وللخدام. هوية قبطية أرثوذكسية، بلغة جيل النهارده.
            </p>
            <p dir="ltr" lang="en" className="sj-body text-[16px] text-[#6b5444] md:text-right">A light for a new generation. Coptic Orthodox tools for youth and their servants.</p>
            <div className="flex flex-wrap justify-center gap-3 pt-2 md:justify-start">
              <Button href={LINKS.interest} solid>أدوات جاهزة للخدام · سجّل اهتمامك</Button>
              <Button href={LINKS.intro}>اعرف سراج في دقيقة</Button>
            </div>
            <SocialIcons links={SOCIALS} size={46} className="justify-center pt-1 md:justify-start" itemClassName="border-2 bg-[#fffaf0] text-[#1f3a75] hover:bg-[#f6e2b5]" itemStyle={{ borderColor: INK }} />
          </div>

          {/* The mark set in an arched niche on lapis-soft */}
          <div className="mx-auto w-full max-w-[340px]">
            <svg viewBox="0 0 100 124" className="w-full" role="img" aria-label="شعار سراج: سراج قبطي فخاري، لهبه صليب">
              <path d="M4 122 V50 A46 46 0 0 1 96 50 V122 Z" fill="#1f3a75" stroke={INK} strokeWidth={1.6} />
              <path d="M12 116 V51 A38 38 0 0 1 88 51 V116 Z" fill="#dbe2f1" stroke={INK} strokeWidth={1.2} />
              <image href="/brands/siraj/mark.svg" x={20} y={30} width={60} height={60} />
              {[0, 1, 2, 3, 4, 5, 6].map((k) => {
                const a = Math.PI + (k * Math.PI) / 6;
                const x = 50 + 42 * Math.cos(a), y = 50 + 42 * Math.sin(a);
                return <path key={k} d={`M${x} ${y - 2.2} L${x + 2.2} ${y} L${x} ${y + 2.2} L${x - 2.2} ${y}Z`} fill="#d4952a" />;
              })}
              <path d="M30 104 H70" stroke={INK} strokeWidth={1} />
              <text x={50} y={112} textAnchor="middle" className="sj-scripture" fontSize={6.5} fill={INK}>مز ١١٩: ١٠٥</text>
            </svg>
          </div>
        </div>
      </section>

      <OrnamentBand />

      {/* SCRIPTURE: the verse the name comes from */}
      <section className="px-5 py-14 md:px-16">
        <figure className="mx-auto flex max-w-[820px] flex-col items-center gap-4 rounded-[24px] border-2 bg-[#fffaf0] px-6 py-10 text-center" style={{ borderColor: INK }}>
          <LineIcon name="coptic-cross" size={36} />
          <blockquote className="sj-scripture text-[34px] leading-[1.7] text-[#2b1d14] md:text-[44px]">
            «<span className="rounded-md bg-[#f6e2b5] px-1">سِرَاجٌ لِرِجْلِي</span> كَلاَمُكَ وَنُورٌ لِسَبِيلِي»
          </blockquote>
          <figcaption className="sj-body text-[15px] text-[#6b5444]">مزمور ١١٩: ١٠٥ · فان دايك</figcaption>
        </figure>
      </section>

      {/* PRODUCT LINES: eight niches, one pigment each */}
      <section className="sj-grid border-y-2 px-5 py-14 md:px-16" style={{ borderColor: INK }}>
        <div className="mx-auto max-w-[1100px]">
          <p className="sj-eyebrow text-[#6b5444]">PRODUCT LINES · خطوط سراج</p>
          <h2 className="sj-display mt-2 text-[36px] font-bold text-[#2b1d14] md:text-[44px]">بنعمل إيه؟</h2>
          <p className="sj-body mt-2 max-w-[60ch] text-[17px] leading-[1.8] text-[#6b5444]">أدوات خدمة جاهزة، كل خط ليه لونه، وكلهم بنفس الهوية القبطية.</p>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4">
            {LINES.map((l) => (
              <li key={l.icon} className="flex flex-col items-center gap-3 text-center">
                <Niche hue={l.hue} soft={l.soft} icon={l.icon} />
                <span className="sj-display text-[22px] font-bold text-[#2b1d14]">{l.ar}</span>
                <span className="sj-eyebrow -mt-2 text-[#6b5444]">{l.en.toUpperCase()}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SIOU: the verse-memory app */}
      <section className="px-5 py-14 md:px-16">
        <div className="mx-auto grid max-w-[1100px] items-center gap-8 rounded-[24px] border-2 bg-[#d3ecf2] p-6 md:grid-cols-[auto_1fr_auto] md:p-10" style={{ borderColor: INK }}>
          <Niche hue="#2b93b0" soft="#fffaf0" icon="line-apps" w={92} />
          <div className="flex flex-col gap-2">
            <p className="sj-eyebrow text-[#6b5444]">APP · تطبيق من سراج</p>
            <h2 className="sj-display text-[36px] font-bold text-[#2b1d14]">
              سيو <span dir="ltr" className="sj-inscription text-[24px] tracking-[0.12em] text-[#1f3a75]">SIOU</span>
            </h2>
            <p className="sj-body max-w-[52ch] text-[17px] leading-[1.8] text-[#2b1d14]">تطبيق للشباب يساعدهم يحفظوا آيات الكتاب المقدس.</p>
          </div>
          <Button href={LINKS.siou} solid>افتح سيو</Button>
        </div>
      </section>

      <OrnamentBand />

      {/* CONTACT */}
      <section className="px-5 py-14 md:px-16">
        <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-6 rounded-[24px] bg-[#1f3a75] px-6 py-12 text-center">
          <img src="/brands/siraj/mark.svg" alt="" width={72} height={72} />
          <h2 className="sj-display text-[36px] font-bold text-[#fffaf0]">خلّي سراج ينوّر خدمتك</h2>
          <p className="sj-body max-w-[52ch] text-[17px] leading-[1.8] text-[#dbe2f1]">ورشة لشبابك، يوم روحي، أو أدوات جاهزة للخدام. كلّمنا ونرتّبها سوا.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button href={LINKS.dm}>اطلب ورشة أو يوم روحي</Button>
            <Button href={LINKS.dm}>كلّمنا</Button>
            <Button href={LINKS.linktree}>كل الروابط</Button>
          </div>
          <SocialIcons links={SOCIALS} size={52} className="justify-center" itemClassName="border-2 bg-[#fffaf0] text-[#1f3a75] hover:bg-[#f6e2b5]" itemStyle={{ borderColor: "#d4952a" }} />
          <p dir="ltr" lang="en" className="sj-body text-[15px] text-[#dbe2f1]">@sirajcoptic</p>
        </div>
      </section>

      <p className="sj-body px-5 pb-8 text-center text-[14px] text-[#6b5444]">
        من شغل <Link href="/siraj" className="font-semibold text-[#1f3a75] underline">Sam</Link> — قسم سراج
      </p>
    </div>
  );
}
