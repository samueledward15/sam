import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DeskTour } from "@/components/DeskTour";
import { sections } from "@/content/sections";
import { getItems } from "@/lib/content";

export const metadata: Metadata = {
  title: "سام — بخلّي الصعب بسيط.",
  description: "صموئيل إدوارد — مهندس بالدراسة، مدرّس بالقلب، بنّاء بالعادة.",
  alternates: { languages: { en: "/", ar: "/ar" } },
};

// Arabic home: the same desk tour, mirrored and in Egyptian Arabic.
export default function ArabicHome() {
  const counts = Object.fromEntries(sections.map((s) => [s.slug, getItems(s.slug).length]));
  return (
    <div lang="ar" dir="rtl" className="flex flex-1 flex-col">
      <Header lang="ar" overlay />
      <main className="flex flex-col">
        <DeskTour counts={counts} lang="ar" />
      </main>
      <Footer lang="ar" />
    </div>
  );
}
