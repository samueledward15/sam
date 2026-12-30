// The way into the Z-Youtubian site, drawn as a sticker in the channel's own colours
// so it stands out from the plain links around it.
export const Z_SITE = "https://z-youtubian.samueledward.com";

const INK = "#2E0E07";

// Used at the content stop on the desk.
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
