import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Headline } from "@/components/Headline";
import { Desk } from "@/components/Desk";
import { Shelf } from "@/components/Shelf";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex flex-col">
        <section className="flex flex-col items-center gap-8 px-5 pb-10 md:px-16 lg:flex-row lg:gap-10">
          <div className="flex w-full flex-col gap-7 lg:w-[480px] lg:shrink-0 xl:w-[540px]">
            <p className="font-mono text-[13px] font-semibold tracking-[1.5px] text-denim">SAMUEL EDWARD — ALEXANDRIA, EG</p>
            <Headline />
            <p className="text-[20px] font-medium leading-[1.45] text-ink-soft md:text-[22px]">
              Engineer by training.<br />Teacher by heart.<br />Builder by habit.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="#explore" className="inline-flex h-[52px] items-center rounded-full bg-ink px-6 font-bold text-white hover:bg-denim">Explore the desk ↓</Link>
              <Link href="/cv" className="inline-flex h-[52px] items-center rounded-full border-[1.5px] border-ink px-6 font-bold hover:bg-white">See my CV</Link>
            </div>
          </div>
          <figure id="desk" className="w-full min-w-0 flex-1">
            <Desk />
            <figcaption className="mt-2 font-mono text-[13px] text-muted">Tip: everything on the desk opens something — try the lamp.</figcaption>
          </figure>
        </section>
        <Shelf />
      </main>
      <Footer />
    </>
  );
}
