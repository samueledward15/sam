import type { Metadata } from "next";
import { Bricolage_Grotesque, Outfit, IBM_Plex_Mono, Alexandria } from "next/font/google";
import "./globals.css";

// Identity fonts: display, body, blueprint labels, Arabic
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], weight: ["500", "700", "800"] });
const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: ["500", "600"] });
const alexandria = Alexandria({ variable: "--font-alexandria", subsets: ["arabic", "latin"], weight: ["500", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://sam-one-murex.vercel.app"),
  title: { default: "Sam — I make hard things simple.", template: "%s · Sam" },
  description: "Samuel Edward — engineer by training, teacher by heart, builder by habit.",
  openGraph: { type: "website", siteName: "Sam", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${outfit.variable} ${plexMono.variable} ${alexandria.variable} antialiased`}
    >
      <body className="min-h-dvh flex flex-col grid-paper">{children}</body>
    </html>
  );
}
