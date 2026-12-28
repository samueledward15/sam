// The way into the Z-Youtubian site, drawn as a sticker in the channel's own colours
// so it stands out from the plain links around it.
export const Z_SITE = "https://z-youtubian.samueledward.com";

const INK = "#2E0E07";

// Header sticker: the detective leans over the edge of the button.
export function ZDoor({ ar }: { ar: boolean }) {
  return (
    <a
      href={Z_SITE}
      className="group ms-auto inline-flex h-10 shrink-0 items-center gap-1 whitespace-nowrap rounded-full border-[2.5px] bg-[#FFF6EC] pe-2 ps-0.5 text-[13px] font-extrabold transition-transform hover:-translate-y-0.5 md:ms-0 md:h-11 md:gap-2 md:pe-4 md:text-[15px]"
      style={{ borderColor: INK, color: INK, boxShadow: `3px 3px 0 ${INK}` }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brands/z-youtubian/mascot-small.webp" alt="" width={44} height={44} className="-mt-2.5 h-[38px] w-auto max-w-none shrink-0 transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110 md:-mt-4 md:h-[50px]" />
      {ar ? "اليوتيوبي" : <span dir="ltr">Z-Youtubian</span>}
    </a>
  );
}

// Bigger version for the content stop on the desk.
export function ZButton({ href, label, className = "" }: { href: string; label: string; className?: string }) {
  return (
    <a
      href={href}
      className={`inline-flex h-[50px] items-center gap-2 whitespace-nowrap rounded-full border-[2.5px] bg-[#E30E0E] px-5 font-bold text-white transition-transform hover:-translate-y-0.5 ${className}`}
      style={{ borderColor: INK, boxShadow: `3px 3px 0 ${INK}` }}
    >
      {label}
    </a>
  );
}
