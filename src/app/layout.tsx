
import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { CartPanel } from "@/components/site/CartPanel";
import { CartToast } from "@/components/site/CartToast";
import { SiteChrome } from "@/components/site/SiteChrome";
import { JsonLd } from "@/components/site/JsonLd";
import { isPrelaunchMode } from "@/lib/launch";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rayasana.cinorium.com"),
  title: {
    default: "Estimate Calculators for Business Websites | Rayasana",
    template: "%s | Rayasana",
  },
  description:
    "Embeddable estimators and calculators that capture leads for home services, finance, property and legal businesses. A Cinorium Product Brand.",
  openGraph: { type: "website", siteName: "Rayasana", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  robots: isPrelaunchMode()
    ? {
        index: false,
        follow: false,
        noarchive: true,
        nosnippet: true,
        noimageindex: true,
        nocache: true,
        googleBot: {
          index: false,
          follow: false,
          noarchive: true,
          nosnippet: true,
          noimageindex: true,
          "max-snippet": 0,
          "max-image-preview": "none",
          "max-video-preview": -1,
        },
      }
    : {
        index: true,
        follow: true,
      },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="flex flex-col min-h-screen antialiased">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Rayasana",
            url: "https://rayasana.cinorium.com",
            logo: "https://rayasana.cinorium.com/brand/rayasana-mark-square.svg",
            parentOrganization: { "@type": "Organization", name: "Cinorium", url: "https://cinorium.com" },
          }}
        />
        <CartProvider>
          <SiteChrome><Header /></SiteChrome>
          <main className="flex-1">{children}</main>
          <SiteChrome>
            <Footer />
            <CartPanel />
            <CartToast />
          </SiteChrome>
        </CartProvider>
      </body>
    </html>
  );
}
