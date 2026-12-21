import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400", "500", "600"] });
const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"], weight: ["500", "600", "700"] });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Bloom Capital · Renewable energy crowdfunding in Nigeria",
    template: "%s · Bloom Capital",
  },
  description:
    "Back vetted solar, wind, biogas, hydro and mini-grid projects across Nigeria from small amounts, and earn returns as they generate power.",
  openGraph: {
    type: "website",
    siteName: "Bloom Capital",
    images: [{ url: "/images/kano-minigrid.jpg", width: 1200, height: 1800, alt: "A solar mini-grid" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0F2E22",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
