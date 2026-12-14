import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DeskTour } from "@/components/DeskTour";
import { sections } from "@/content/sections";
import { getItems } from "@/lib/content";
import type { Metadata } from "next";

// Canonical + hreflang pairing with the Arabic home
export const metadata: Metadata = {
  alternates: { canonical: "/", languages: { en: "/", ar: "/ar", "x-default": "/" } },
};

export default function Home() {
  const counts = Object.fromEntries(sections.map((s) => [s.slug, getItems(s.slug).length]));
  return (
    <>
      <Header overlay />
      <main className="flex flex-col">
        <DeskTour counts={counts} />
      </main>
      <Footer />
    </>
  );
}
