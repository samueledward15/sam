import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-5 py-24 text-center">
      <svg aria-hidden="true" viewBox="0 0 120 120" className="h-28 w-28">
        <circle cx="38" cy="44" r="12" fill="#2A211C" /><circle cx="82" cy="44" r="12" fill="#2A211C" />
        <circle cx="60" cy="62" r="34" fill="#C98E6B" />
        <circle cx="44" cy="34" r="15" fill="#2A211C" /><circle cx="60" cy="28" r="16" fill="#2A211C" /><circle cx="76" cy="34" r="15" fill="#2A211C" />
        <circle cx="48" cy="64" r="4" fill="#1E2A3B" /><circle cx="72" cy="64" r="4" fill="#1E2A3B" />
        <path d="M50 82 Q60 76 70 82" fill="none" stroke="#1E2A3B" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <p className="font-mono text-[13px] font-semibold tracking-[1.5px] text-denim">ERROR 404 — PART NOT FOUND</p>
      <h1 className="font-display text-[44px] font-extrabold leading-none tracking-[-1.5px] md:text-[64px]">This page isn’t on my desk.</h1>
      <Link href="/" className="inline-flex h-[52px] items-center rounded-full bg-ink px-6 font-bold text-white hover:bg-denim">Back to the desk</Link>
    </main>
  );
}
