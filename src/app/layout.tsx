import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileActionBar } from "@/components/MobileActionBar";
import { BUSINESS_INFO } from "@/data/business";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS_INFO.intendedDomain),
  title: {
    default:
      "SMA Business Hub – Financial Services & Solar Solutions in Karimnagar",
    template: "%s | SMA Business Hub",
  },
  description:
    "Explore loan and insurance enquiries and rooftop solar power solutions with SMA Business Hub in Karimnagar, Telangana. Contact Srinu for guidance.",
  keywords: [
    "Financial services Karimnagar",
    "loans in Karimnagar",
    "business loans Telangana",
    "home loan guidance",
    "MSME loans India",
    "rooftop solar Karimnagar",
    "solar panels Telangana",
    "PM Surya Ghar subsidy guidance",
  ],
  // Demo kept private & noindex until client approval and domain launch.
  // Flip to { index: true, follow: true } when ready for production indexing.
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: BUSINESS_INFO.brandName,
    title:
      "SMA Business Hub – Financial Services & Solar Solutions in Karimnagar",
    description:
      "Explore loan and insurance enquiries and rooftop solar power solutions with SMA Business Hub in Karimnagar, Telangana.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BUSINESS_INFO.brandName,
    url: BUSINESS_INFO.intendedDomain,
    telephone: BUSINESS_INFO.phoneDisplay,
    email: BUSINESS_INFO.email,
    founder: {
      "@type": "Person",
      name: BUSINESS_INFO.proprietor,
      jobTitle: BUSINESS_INFO.proprietorTitle,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_INFO.address.line1,
      addressLocality: BUSINESS_INFO.address.city,
      addressRegion: BUSINESS_INFO.address.state,
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "City", name: "Karimnagar" },
    ],
    knowsAbout: [
      "Personal Loans",
      "Business Loans",
      "Housing Loans",
      "Mortgage Loans",
      "MSME Loans",
      "Vehicle Insurance",
      "Rooftop Solar Power Solutions",
      "PM Surya Ghar Subsidy Guidance",
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white pb-16 text-[#111827] lg:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <MobileActionBar />
      </body>
    </html>
  );
}
