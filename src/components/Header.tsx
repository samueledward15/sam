import Link from "next/link";
import { ZDoor } from "./ZDoor";

// Shared header. `lang` flips the language toggle and nav labels.
export function Header({ lang = "en", overlay = false }: { lang?: "en" | "ar"; overlay?: boolean }) {
  const ar = lang === "ar";
  const nav = ar
    ? [{ href: "/ar#explore", label: "الشغل" }, { href: "/brands", label: "البراندات" }, { href: "/ideas", label: "الأفكار" }, { href: "/about", label: "عنّي" }]
    : [{ href: "/#explore", label: "Work" }, { href: "/brands", label: "Brands" }, { href: "/ideas", label: "Ideas" }, { href: "/about", label: "About" }];

  return (
    <header className={`flex flex-wrap items-center justify-between gap-4 px-5 py-5 md:gap-2 md:px-7 md:py-7 lg:px-16 ${overlay ? "absolute inset-x-0 top-0 z-40" : ""}`}>
      <Link href={ar ? "/ar" : "/"} className="font-display text-[30px] font-extrabold leading-none tracking-[-1px] text-ink" dir="ltr">
        sam<span className="text-lamp">.</span>
      </Link>

      <nav aria-label="Main" className="order-3 flex w-full items-center gap-2.5 whitespace-nowrap text-[14px] font-semibold md:order-none md:w-auto md:gap-3 md:text-[15px] lg:gap-9">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} className="hover:text-denim">{n.label}</Link>
        ))}
        <ZDoor ar={ar} />
      </nav>

      <div className="flex items-center gap-3">
        <Link
          href={ar ? "/" : "/ar"}
          lang={ar ? "en" : "ar"}
          className="inline-flex h-11 items-center rounded-full border-[1.5px] border-ink px-4 font-mono text-sm font-semibold"
        >
          {ar ? "EN" : "ع"}
        </Link>
        <Link
          href="/cv"
          className="inline-flex h-11 items-center rounded-full bg-denim px-5 text-[15px] font-bold text-white hover:bg-ink"
        >
          {ar ? "اشتغل معايا ←" : "Hire Sam →"}
        </Link>
      </div>
    </header>
  );
}
