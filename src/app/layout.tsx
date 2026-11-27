import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCallBar from "@/components/MobileCallBar";
import FloatingCall from "@/components/FloatingCall";
import SmoothScroll from "@/components/SmoothScroll";
import { site } from "@/lib/site";
import { areas, services } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Same-Day Mobile Notary in ${site.city}, ${site.state}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: ["mobile notary", `mobile notary ${site.city}`, "loan signing agent", "hospital notary", "same day notary", "power of attorney notary", "notary near me"],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} | Same-Day Mobile Notary`,
    description: site.description,
    images: [{ url: "https://images.unsplash.com/photo-1578496781307-30c2b531c05a?auto=format&fit=crop&w=1200&h=630&q=80", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0b1426",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Notary",
  name: site.name,
  description: site.description,
  url: site.url,
  email: site.email,
  telephone: site.phone,
  areaServed: areas.map((a) => ({ "@type": "City", name: `${a.city}, ${site.state}` })),
  priceRange: "$$",
  openingHours: ["Mo-Fr 07:00-22:00", "Sa 08:00-21:00", "Su 10:00-19:00"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Mobile notary services",
    itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.short } })),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SmoothScroll />
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileCallBar />
        <FloatingCall />
      </body>
    </html>
  );
}
