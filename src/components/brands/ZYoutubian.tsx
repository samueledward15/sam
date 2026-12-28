import Link from "next/link";
import { Baloo_Bhaijaan_2, Lalezar, Readex_Pro } from "next/font/google";
import { SocialIcons } from "./SocialIcons";
import { latestVideos, type Video } from "@/lib/youtube";

// Z-Youtubian (اليوتيوبي) — drawn in the channel's own design system:
// Z Red, case-file cream, outline ink, plaid from the cap, one clue-gold highlight,
// sticker style (thick outline, hard offset shadow), Arabic first.
const display = Baloo_Bhaijaan_2({ subsets: ["arabic", "latin"], weight: ["600", "800"], variable: "--zy-display" });
const body = Readex_Pro({ subsets: ["arabic", "latin"], weight: ["400", "500", "700"], variable: "--zy-body" });
const punch = Lalezar({ subsets: ["arabic", "latin"], weight: "400", variable: "--zy-punch" });

const CHANNEL = "https://www.youtube.com/@z-youtubian";
const SITE = "https://z-youtubian.samueledward.com"; // the picks site, repo: youtubian
const GUIDE = `${SITE}/brand`; // the brand tour and guide, same repo
const CHANNEL_ID = "UCnVt7X6c9jIvbGABnYbLgfA";
const SOCIALS = {
  youtube: CHANNEL,
  facebook: "https://www.facebook.com/zyoutubian",
  instagram: "https://instagram.com/z_youtubian",
  tiktok: "https://tiktok.com/@z_youtubian",
};

// Used only if YouTube's feed can't be reached at build time.
const FALLBACK: Video[] = [
  { id: "dL92Txn-0mA", title: "كورس محو الامية المالية اونلاين - المحاضرة العاشرة | الاستثمار ٣", published: "2026-10-21" },
  { id: "Xahc1VWkPIA", title: "كورس محو الامية المالية اونلاين - المحاضرة التاسعة | الاستثمار ٢", published: "2026-10-12" },
  { id: "oHQGHtLecO8", title: "كورس محو الامية المالية اونلاين - المحاضرة الثامنة | الاستثمار ١", published: "2026-10-05" },
];

// The four rooms of the picks site.
const ROOMS = [
  { ar: "القنوات", en: "Channels", line: "حائط ستيكرات: دوس على أي قناة تعرف بتاعة مين", href: "/channels" },
  { ar: "الفيديوهات", en: "Videos", line: "سينما: قول معاك وقت قد إيه وهيشتغل الفيلم", href: "/videos" },
  { ar: "الكورسات", en: "Courses", line: "رف كورسات كاملة ببلاش", href: "/playlists" },
  { ar: "لوحة القضية", en: "Case board", line: "كل المواضيع متربطة ببعض بخيط أحمر", href: "/map" },
];

const date = (d: string) => new Date(d).toLocaleDateString("ar-EG", { day: "numeric", month: "long", year: "numeric" });

const outline = "#2E0E07";
const sticker = `5px 5px 0 ${outline}`;

export async function ZYoutubianPage() {
  const videos = (await latestVideos(CHANNEL_ID, FALLBACK)).slice(0, 6);

  return (
    <div lang="ar" dir="rtl" className={`${display.variable} ${body.variable} ${punch.variable} zy`}>
      {/* HERO: case-file card on the plaid */}
      <section className="zy-plaid px-5 py-10 md:px-16 md:py-16">
        <div className="mx-auto grid max-w-[1200px] items-center gap-8 rounded-[28px] border-[3px] bg-[#FFF6EC] p-6 md:grid-cols-[1fr_360px] md:p-12" style={{ borderColor: outline, boxShadow: `8px 8px 0 ${outline}` }}>
          <div className="flex flex-col gap-5">
            <p className="zy-body text-[15px] font-bold text-[#C20A0F]">قناة ترشيحات · Recommendation channel</p>
            <h1 className="zy-punch text-[72px] leading-[1.05] text-[#E30E0E] md:text-[112px]">اليوتيوبي</h1>
            <p className="zy-display text-[30px] font-extrabold leading-tight text-[#2E0E07] md:text-[40px]">
              يوتيوبي <span className="relative isolate inline-block">مش<span className="absolute inset-x-0 bottom-1 -z-10 h-3 rounded-full bg-[#F5B731]" /></span> يوتيوبر.
            </p>
            <p className="zy-body max-w-[46ch] text-[18px] leading-relaxed text-[#5A3829]">
              بقضّي ساعات على يوتيوب عشان أدوّرلك على أحسن الفيديوهات والشورتس والبلايليستات والقنوات اللي تستاهل وقتك.
              قضايا جديدة على طول: بندوّر، بنفحص، ونقولك ليه تتفرج.
            </p>
            <p dir="ltr" lang="en" className="zy-display text-left text-[17px] font-semibold text-[#5A3829] md:text-right">Youtubian, not YouTuber — I dig through YouTube so you don&apos;t have to.</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={SITE} className="zy-display inline-flex h-12 items-center rounded-full border-[3px] bg-[#E30E0E] px-6 text-[18px] font-extrabold text-white transition-transform hover:-translate-y-0.5" style={{ borderColor: outline, boxShadow: sticker }}>
                ادخل الموقع ←
              </a>
              <a href={`${CHANNEL}?sub_confirmation=1`} target="_blank" rel="noopener noreferrer" className="zy-display inline-flex h-12 items-center rounded-full border-[3px] bg-[#FFF6EC] px-6 text-[18px] font-extrabold text-[#2E0E07] transition-transform hover:-translate-y-0.5" style={{ borderColor: outline, boxShadow: sticker }}>
                اشترك في القناة
              </a>
              <a href="https://forms.gle/tjXNGU5RRNHiiT1t6" target="_blank" rel="noopener noreferrer" className="zy-display inline-flex h-12 items-center rounded-full border-[3px] bg-[#FFF6EC] px-6 text-[18px] font-extrabold text-[#2E0E07] transition-transform hover:-translate-y-0.5" style={{ borderColor: outline, boxShadow: sticker }}>
                اطلب ترشيح
              </a>
              <a href="#tour" className="zy-display inline-flex h-12 items-center rounded-full border-[3px] bg-[#FFF6EC] px-6 text-[18px] font-extrabold text-[#2E0E07] transition-transform hover:-translate-y-0.5" style={{ borderColor: outline, boxShadow: sticker }}>
                جولة مع المحقق ↓
              </a>
            </div>
            <SocialIcons links={SOCIALS} size={46} className="pt-1" itemClassName="border-[3px] bg-[#FFF6EC] text-[#E30E0E] hover:bg-[#F5B731]" itemStyle={{ borderColor: outline, boxShadow: `3px 3px 0 ${outline}` }} />
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brands/z-youtubian/mascot.webp" alt="اليوتيوبي: محقق أحمر بنظارة وقبعة كاروهات" className="mx-auto w-[240px] md:w-full" />
        </div>
      </section>

      {/* THE SITE: four rooms, one click away */}
      <section className="bg-[#FFF6EC] px-5 pb-4 pt-14 md:px-16">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="zy-display text-[34px] font-extrabold text-[#2E0E07]">كل الترشيحات في مكان واحد</h2>
          <p className="zy-body mb-7 mt-1 text-[17px] leading-relaxed text-[#5A3829]">أحسن اللي لقيته على يوتيوب، ومع كل ترشيح يناسب مين وليه. ادخل من أي باب.</p>
          <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
            <a href={`${SITE}/map`} className="group block overflow-hidden rounded-[22px] border-[4px] transition-transform hover:-translate-y-1" style={{ borderColor: outline, boxShadow: `0 9px 0 ${outline}` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brands/z-youtubian/site.webp" alt="لوحة القضية على موقع اليوتيوبي: مواضيع على ورق كرافت مربوطة بخيط أحمر" loading="lazy" width={1280} height={720} className="block h-full w-full object-cover object-top" />
            </a>
            <ul className="grid grid-cols-2 gap-4">
              {ROOMS.map((r) => (
                <li key={r.en}>
                  <a href={`${SITE}${r.href}`} className="flex h-full flex-col rounded-[18px] border-[3px] bg-white p-4 transition-transform hover:-translate-y-1 md:p-5" style={{ borderColor: outline, boxShadow: sticker }}>
                    <span className="zy-display block text-[23px] font-extrabold leading-tight text-[#E30E0E]">{r.ar}</span>
                    <span className="zy-body mt-1 block text-[15px] leading-relaxed text-[#2E0E07]">{r.line}</span>
                    <span dir="ltr" lang="en" className="zy-body mt-auto block pt-2 text-right text-[13px] font-medium text-[#5A3829]">{r.en}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* THE TOUR: 12 scenes with the detective, live from the brand site */}
      <section id="tour" className="scroll-mt-4 bg-[#FFF6EC] px-4 py-14 md:px-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 px-1">
            <div>
              <h2 className="zy-display text-[34px] font-extrabold text-[#2E0E07]">ادخل ملف القضية</h2>
              <p className="zy-body mt-1 text-[17px] leading-relaxed text-[#5A3829]">جولة مع المحقق نفسه: دوس، اسحب، وغيّر الخلفية.</p>
              <p dir="ltr" lang="en" className="zy-body text-right text-[14px] text-[#5A3829]">A tour with the detective. Tap EN for English.</p>
            </div>
            <a href={GUIDE} target="_blank" rel="noopener noreferrer" className="zy-display text-[18px] font-extrabold text-[#C20A0F] underline underline-offset-4">افتحها ملء الشاشة ←</a>
          </div>
          <iframe src={`${GUIDE}/?embed=1`} title="جولة هوية اليوتيوبي · Z-Youtubian tour" loading="lazy" allow="autoplay; clipboard-write; fullscreen" className="zy-tour block w-full rounded-[28px] border-[4px] bg-[#FFF6EC]" style={{ borderColor: outline, boxShadow: `0 9px 0 ${outline}` }} />
        </div>
      </section>

      {/* LATEST CASES — straight from the channel */}
      <section className="zy-plaid-quiet px-5 py-14 md:px-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="zy-display text-[34px] font-extrabold text-[#2E0E07]">آخر الحلقات</h2>
              <p className="zy-body text-[16px] text-[#5A3829]">بتتحدّث لوحدها من القناة</p>
            </div>
            <a href={`${CHANNEL}/videos`} target="_blank" rel="noopener noreferrer" className="zy-display text-[18px] font-extrabold text-[#C20A0F] underline underline-offset-4">كل الحلقات ←</a>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((v, i) => (
              <li key={v.id}>
                <a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-[18px] border-[3px] bg-white transition-transform hover:-translate-y-1" style={{ borderColor: outline, boxShadow: sticker }}>
                  <span className="relative block">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" className="aspect-video w-full border-b-[3px] object-cover" style={{ borderColor: outline }} />
                    {i === 0 && <span className="zy-display absolute right-3 top-3 rotate-[-6deg] rounded-md border-[3px] bg-[#F5B731] px-2 py-0.5 text-[15px] font-extrabold text-[#2E0E07]" style={{ borderColor: outline }}>الجديدة</span>}
                  </span>
                  <span className="block p-4">
                    <span className="zy-body block text-[16px] font-bold leading-snug text-[#2E0E07]">{v.title.replace(/(\s*#[^\s#]+)+\s*$/, "")}</span>
                    <span className="zy-body mt-2 block text-[13px] text-[#5A3829]">{date(v.published)}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* MADE FOR THE CHANNEL */}
      <section className="bg-[#FFF6EC] px-5 py-14 md:px-16">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="zy-display mb-8 text-[34px] font-extrabold text-[#2E0E07]">اتعمل للقناة</h2>
          <ul className="grid gap-5 md:grid-cols-3">
            {[
              { t: "كورس محو الأمية المالية", d: "كورس كامل ببلاش، ونسخة Udemy جاية", href: "/finance/financial-literacy-course" },
              { t: "حاسبة «ليه لازم تستثمر؟»", d: "شوف فلوسك هتبقى كام بعد سنين", href: "/finance/investment-calculator" },
              { t: "دليل الهوية البصرية", d: "الألوان والماسكوت والباترنز، وكله بيتحمّل", href: `${GUIDE}/#home` },
            ].map((x) => (
              <li key={x.t}>
                <a href={x.href} {...(x.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="block h-full rounded-[18px] border-[3px] bg-white p-5 transition-transform hover:-translate-y-1" style={{ borderColor: outline, boxShadow: sticker }}>
                  <span className="zy-display block text-[22px] font-extrabold text-[#E30E0E]">{x.t}</span>
                  <span className="zy-body mt-1 block text-[16px] text-[#2E0E07]">{x.d}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FIND US */}
      <section className="bg-[#E30E0E] px-5 py-14 md:px-16">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="zy-display text-[34px] font-extrabold text-white">لاقيني في كل حتة</h2>
            <p dir="ltr" lang="en" className="zy-body text-right text-[16px] text-white/90">YouTube @z-youtubian · Instagram &amp; TikTok @z_youtubian</p>
            <SocialIcons links={SOCIALS} size={52} className="mt-3" itemClassName="border-[3px] bg-[#FFF6EC] text-[#E30E0E] hover:bg-[#F5B731]" itemStyle={{ borderColor: outline, boxShadow: sticker }} />
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { label: "الموقع", url: SITE },
              { label: "يوتيوب", url: CHANNEL },
              { label: "اطلب ترشيح", url: "https://forms.gle/tjXNGU5RRNHiiT1t6" },
              { label: "كورس محو الأمية المالية", url: "/finance/financial-literacy-course" },
              { label: "للتعاون", url: "mailto:zyoutubian@gmail.com" },
              { label: "كل الروابط", url: "https://linktr.ee/z_youtubian" },
            ].map((l) => (
              <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer" className="zy-display inline-flex h-12 items-center rounded-full border-[3px] bg-[#FFF6EC] px-6 text-[18px] font-extrabold text-[#2E0E07]" style={{ borderColor: outline, boxShadow: sticker }}>
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <p className="zy-body bg-[#FFF6EC] px-5 py-6 text-center text-[14px] text-[#5A3829]">
        من شغل <Link href="/content" className="font-bold text-[#C20A0F] underline">Sam</Link> — قسم المحتوى
      </p>
    </div>
  );
}
