import Image from "next/image";
import Link from "next/link";
import scene from "../../public/desk-scene.webp";

// Sam's desk — v3: one clay render (made with Gemini, Dec 2026) + clickable hotspots on top.
// Boxes are in the image's own pixels (2576×1438) and turned into % so they scale with it.
const W = 2576;
const H = 1438;

type Spot = { href: string; name: string; box: [number, number, number, number] };

const spots: Spot[] = [
  { href: "/teaching", name: "Teaching", box: [585, 320, 1055, 660] },
  { href: "/about", name: "About Sam", box: [1110, 215, 1475, 700] },
  { href: "/ideas", name: "Ideas", box: [1740, 420, 1910, 640] },
  { href: "/content", name: "Content", box: [725, 780, 865, 1180] },
  { href: "/engineering", name: "Engineering", box: [230, 1085, 870, 1300] },
  { href: "/history", name: "Church History", box: [870, 1040, 1195, 1290] },
  { href: "/siraj", name: "Siraj", box: [1380, 840, 1620, 1280] },
  { href: "/apps", name: "Apps", box: [1625, 870, 2105, 1250] },
  { href: "/finance", name: "Finance", box: [2110, 1055, 2265, 1285] },
];

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

// A living light: a soft glow that pulses over a light source in the render
function Glow({ x, y, size, className = "" }: { x: number; y: number; size: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full mix-blend-screen glow-pulse ${className}`}
      style={{
        left: pct(x - size / 2, W), top: pct(y - size / 2, H), width: pct(size, W), aspectRatio: "1",
        background: "radial-gradient(circle, rgba(255,214,122,.55) 0%, rgba(242,182,74,.18) 45%, rgba(242,182,74,0) 70%)",
      }}
    />
  );
}

export function Desk() {
  return (
    <div className="relative overflow-hidden rounded-[30px] border-[1.5px] border-ink bg-paper">
      <Image
        src={scene}
        alt="Sam laughing at his desk, with a blueprint, a microphone, books, a glowing oil lamp, a laptop, a coin jar, a chalkboard and a hanging light bulb"
        priority
        placeholder="blur"
        sizes="(min-width: 768px) 60vw, 100vw"
        className="block h-auto w-full"
      />

      <Glow x={1468} y={1030} size={360} />
      <Glow x={1823} y={575} size={300} className="[animation-delay:1.2s]" />

      <nav aria-label="Sections on the desk">
        {spots.map(({ href, name, box: [x1, y1, x2, y2] }) => (
          <Link
            key={href}
            href={href}
            aria-label={name}
            className="hotspot group absolute rounded-[18px]"
            style={{ left: pct(x1, W), top: pct(y1, H), width: pct(x2 - x1, W), height: pct(y2 - y1, H) }}
          >
            <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-[115%] whitespace-nowrap rounded-full bg-ink px-3 py-1.5 font-mono text-[12px] font-semibold tracking-[1px] text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              {name.toUpperCase()} →
            </span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
