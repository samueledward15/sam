import Link from "next/link";
import Image from "next/image";
import { ViewTransition } from "react";
import { PIECES, pieceId } from "@/content/pieces";
import { ClayBulb } from "./ClayBulb";
import { Header } from "./Header";
import { Footer } from "./Footer";

// Blueprint "title block" frame shared by every inner page.
export function SectionShell({ part, title, kicker, tint = "#DCE8F5", piece, lang, back = { href: "/#explore", label: "BACK TO THE DESK" }, children }: {
  part: string; title: string; kicker: string; tint?: string; piece?: string;
  back?: { href: string; label: string }; lang?: string; children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="px-5 pb-16 md:px-16">
        <Link href={back.href} className="font-mono text-[13px] font-semibold text-denim hover:text-ink">← {back.label}</Link>
        <div className="mt-6 overflow-hidden rounded-[30px] border-[1.5px] border-ink bg-white">
          <div className="flex items-end justify-between gap-6 p-8 md:p-12" style={{ background: tint }}>
            <div className="flex flex-col gap-3">
              <p className="font-mono text-[13px] font-semibold tracking-[1.5px] text-denim">PART {part} — {kicker.toUpperCase()}</p>
              <h1 lang={lang} dir={lang === "ar" ? "rtl" : undefined} className="font-display text-[44px] font-extrabold leading-none tracking-[-1.5px] md:text-[72px] md:tracking-[-2.5px]">{title}</h1>
            </div>
            {piece && (
              <ViewTransition name={`piece-${pieceId(piece)}`} share="morph" default="none">
                {pieceId(piece) === "bulb" ? (
                  <ClayBulb className="section-piece hidden h-[150px] w-auto shrink-0 drop-shadow-[0_14px_14px_rgba(30,42,59,0.18)] sm:block md:h-[190px]" />
                ) : (
                  <Image
                    src={PIECES[pieceId(piece)]}
                    alt=""
                    sizes="320px"
                    priority
                    className="section-piece hidden h-[150px] w-auto shrink-0 drop-shadow-[0_14px_14px_rgba(30,42,59,0.18)] sm:block md:h-[190px]"
                  />
                )}
              </ViewTransition>
            )}
          </div>
          <div className="p-8 md:p-12">{children}</div>
          <div className="grid grid-cols-3 border-t-[1.5px] border-ink font-mono text-[12px] font-semibold">
            <span className="border-r-[1.5px] border-ink px-4 py-3">DRAWN BY: SAM</span>
            <span className="border-r-[1.5px] border-ink px-4 py-3">SCALE: 1:1</span>
            <span className="px-4 py-3">REV: A</span>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export function ComingSoon({ what }: { what: string }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="max-w-[60ch] text-[19px] leading-relaxed text-ink-soft">{what}</p>
      <p className="font-mono text-[13px] text-muted">This part of the desk is still being built. Check back soon.</p>
    </div>
  );
}
