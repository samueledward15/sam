import type { Metadata } from "next";
import { SectionShell, ComingSoon } from "@/components/SectionShell";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <SectionShell part="00" title="About Sam" kicker="The person at the desk">
      <ComingSoon what="Mechanical engineer from Alexandria, teacher for ten years, and a builder of apps, courses and content that make hard things simple." />
    </SectionShell>
  );
}
