import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = { title: "سام — بخلّي الصعب بسيط." };

// Arabic home: structure ready, full content comes later.
export default function ArabicHome() {
  return (
    <div lang="ar" dir="rtl" className="flex flex-1 flex-col">
      <Header lang="ar" />
      <main className="flex flex-col gap-7 px-5 pb-16 md:px-16">
        <p className="text-[14px] font-bold text-denim">صموئيل إدوارد — إسكندرية</p>
        <h1 className="text-[48px] font-extrabold leading-[1.3] md:text-[80px]">
          بخلّي <span className="text-[#8A93A0] line-through decoration-lamp decoration-[6px]">الصعب</span> <span className="text-denim">بسيط.</span>
        </h1>
        <p className="text-[20px] leading-relaxed text-ink-soft">مهندس بالدراسة. مدرّس بالقلب. بنّاء بالعادة.</p>
        <p className="text-[15px] text-muted">النسخة العربية لسه بتتبني. <Link href="/" lang="en" className="font-bold text-denim underline">English version</Link></p>
      </main>
      <Footer />
    </div>
  );
}
