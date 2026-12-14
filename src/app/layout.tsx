import type { Metadata } from "next";
import { Bricolage_Grotesque, Outfit, IBM_Plex_Mono, Alexandria } from "next/font/google";
import "./globals.css";

// Identity fonts: display, body, blueprint labels, Arabic
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], weight: ["500", "700", "800"] });
const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: ["500", "600"] });
const alexandria = Alexandria({ variable: "--font-alexandria", subsets: ["arabic", "latin"], weight: ["500", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://samueledward.com"),
  // SEO: full name leads the title so Google ties the site to "Samuel Edward"
  title: { default: "Samuel Edward — I make hard things simple.", template: "%s · Samuel Edward" },
  description: "Samuel Edward — engineer by training, teacher by heart, builder by habit.",
  openGraph: { type: "website", siteName: "Samuel Edward", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

// Person + WebSite schema; sameAs = profiles that prove this site is Samuel's
const SITE = "https://samueledward.com";
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE}/#person`,
      name: "Samuel Edward",
      alternateName: ["Sam", "صموئيل إدوارد"],
      url: SITE,
      email: "mailto:samuel@samueledward.com",
      jobTitle: "Mechanical Engineer & Educator",
      worksFor: { "@type": "Organization", name: "Orascom Development" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Alexandria University" },
      address: { "@type": "PostalAddress", addressLocality: "Alexandria", addressCountry: "EG" },
      knowsLanguage: ["ar", "en"],
      sameAs: [
        "https://www.youtube.com/@z-youtubian",
        "https://www.youtube.com/channel/UCnVt7X6c9jIvbGABnYbLgfA",
        "https://linktr.ee/z_youtubian",
        "https://www.instagram.com/sirajcoptic",
        "https://linktr.ee/sirajcoptic",
        "https://linktr.ee/comnt.academy",
        "https://www.youtube.com/@comnt.academy",
        "https://github.com/samueledward15",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "Samuel Edward",
      inLanguage: ["en", "ar"],
      publisher: { "@id": `${SITE}/#person` },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${outfit.variable} ${plexMono.variable} ${alexandria.variable} antialiased`}
    >
      <body className="min-h-dvh flex flex-col grid-paper">
        {/* Structured data: tells search engines who this site belongs to */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
