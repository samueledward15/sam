import Link from "next/link";

// Shared footer: the tagline, the ways to reach Sam, the language switch.
export function Footer({ lang = "en" }: { lang?: "en" | "ar" }) {
  const ar = lang === "ar";
  const links = [
    { href: "mailto:samuel@samueledward.com", label: "samuel@samueledward.com", dir: "ltr" },
    { href: "https://www.linkedin.com/in/samueledward/", label: "LinkedIn", external: true },
    { href: "/cv", label: ar ? "السيرة الذاتية" : "CV" },
    { href: ar ? "/" : "/ar", label: ar ? "English" : "العربية", lang: ar ? "en" : "ar" },
  ];
  return (
    <footer className="mt-auto border-t-[1.5px] border-ink/10 px-5 py-10 md:px-16">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-2">
          <Link href={ar ? "/ar" : "/"} dir="ltr" className="self-start font-display text-[26px] font-extrabold leading-none tracking-[-1px] text-ink">
            sam<span className="text-lamp">.</span>
          </Link>
          <p className={ar ? "text-[15px] text-muted" : "font-mono text-[12px] font-semibold tracking-[1px] text-muted"}>
            {ar ? "البساطة، بهندسة. · إسكندرية · ٢٠٢٦" : "SIMPLICITY, ENGINEERED. · ALEXANDRIA, EG · 2026"}
          </p>
        </div>
        <nav aria-label={ar ? "تواصل" : "Contact"} className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold">
          {links.map((l) => (
            <a key={l.href} href={l.href} lang={l.lang} dir={l.dir} {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="hover:text-denim">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
