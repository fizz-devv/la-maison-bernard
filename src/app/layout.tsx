import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BottomBar } from "@/components/BottomBar";
import { StructuredData } from "@/components/StructuredData";
import { BAKERY, SITE_URL } from "@/data/bakery";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BAKERY.name} — Boulangerie, Pâtisserie & Traiteur à ${BAKERY.city}`,
    template: `%s | ${BAKERY.name}`,
  },
  description:
    "La Maison Bernard à Cappelle-la-Grande (59180) : boulangerie, pâtisserie et traiteur artisanal. Pains au levain naturel, viennoiseries, pâtisseries et chocolats maison.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: BAKERY.name,
    title: `${BAKERY.name} — Boulangerie, Pâtisserie & Traiteur`,
    description:
      "Pains au levain naturel, pâtisseries et chocolats maison au 63 rue du Kroemmenhouck, 59180 Cappelle-la-Grande.",
    images: [
      {
        url: "/images/vitrine-boulangerie.jpg",
        width: 450,
        height: 600,
        alt: "Vitrine de viennoiseries et pains de La Maison Bernard",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${cormorant.variable} ${manrope.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-porcelain text-espresso antialiased">
        <StructuredData />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <BottomBar />
      </body>
    </html>
  );
}
