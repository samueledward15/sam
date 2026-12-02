"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

// Sam's desk — v4: the Gemini clay render, traced to vectors in VectorCraft and split into
// one <a class="desk-obj"> group per object (tools/build_desk_svg.py). The SVG is ~2 MB raw /
// ~0.6 MB compressed, so it loads after first paint over a tiny preview image.
export function Desk() {
  const [svg, setSvg] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    let alive = true;
    fetch("/desk.svg")
      .then((r) => r.text())
      .then((t) => alive && setSvg(t))
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  // Links inside the SVG: navigate client-side instead of a full reload
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest("a");
      const href = a?.getAttribute("href");
      if (href?.startsWith("/") && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        router.push(href);
      }
    };
    el.addEventListener("click", onClick);
    return () => el.removeEventListener("click", onClick);
  }, [router]);

  return (
    <div
      ref={box}
      className="relative aspect-[1600/893] overflow-hidden rounded-[30px] border-[1.5px] border-ink bg-paper bg-cover"
      style={{ backgroundImage: "url(/desk-preview.webp)" }}
    >
      {svg ? (
        <div className="desk-wrap absolute inset-0" dangerouslySetInnerHTML={{ __html: svg }} />
      ) : (
        <span className="sr-only">Loading Sam&apos;s desk…</span>
      )}
    </div>
  );
}
