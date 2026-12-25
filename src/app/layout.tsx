
import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { CartPanel } from "@/components/site/CartPanel";
import { isPrelaunchMode } from "@/lib/launch";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rayasana.cinorium.com"),
  title: {
    default: "Rayasana | Intelligent Tools. Better Decisions.",
    template: "%s | Rayasana",
  },
  description:
    "Rayasana builds customizable US calculators, financial utilities, and embeddable decision software for Finance, Property, and Legal professionals. A Cinorium Product Brand.",
  alternates: { canonical: "/" },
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
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="flex flex-col min-h-screen antialiased">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartPanel />
        </CartProvider>
      </body>
    </html>
  );
}
