import type { Metadata } from "next";
import { Cinzel, Libre_Baskerville, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { brand } from "@/config/brand";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

const libre = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-libre",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-cinzel",
});

const source = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-source",
});

export const metadata: Metadata = {
  title: {
    default: `${brand.organizationName} — ${brand.tagline}`,
    template: `%s | ${brand.organizationName}`,
  },
  description: "The international home of Sacred Melon doctrine, cultivation, ceremony, education and communal distribution.",
  metadataBase: new URL("https://melondance.com"),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${libre.variable} ${cinzel.variable} ${source.variable} antialiased`}>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
