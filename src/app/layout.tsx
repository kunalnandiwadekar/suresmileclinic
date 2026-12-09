import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import StructuredData from "@/components/StructuredData";
import TrackingListener from "@/components/TrackingListener";
import { SITE_CONFIG } from "@/constants/site";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.suresmileclinic.com"),
  title: {
    default: `Sure Smile Dental Clinic | Dentist in Khar West, Mumbai`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "Dental and orthodontic care in Khar West, Mumbai. Invisalign, implants, cosmetic dentistry, and general dentistry.",
  alternates: {
    canonical: "https://www.suresmileclinic.com",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.suresmileclinic.com",
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} | Premium Dental Care in Khar West, Mumbai`,
    description:
      "Premium Dental & Orthodontic Centre offering Invisalign, Laser Dentistry, Dental Implants, Cosmetic Dentistry and Smile Makeovers in Khar West, Mumbai.",
    images: [
      {
        url: "/images/hero-treatment.webp",
        width: 1200,
        height: 630,
        alt: SITE_CONFIG.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} | Premium Dental Care in Khar West, Mumbai`,
    description:
      "Premium Dental & Orthodontic Centre offering Invisalign, Laser Dentistry, Dental Implants, Cosmetic Dentistry and Smile Makeovers in Khar West, Mumbai.",
    images: ["/images/hero-treatment.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <StructuredData />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-25B8RJS0KQ"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-25B8RJS0KQ');
          `}
        </Script>
        <TrackingListener />
        {children}
      </body>
    </html>
  );
}
