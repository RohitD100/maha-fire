import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";

const SITE_URL = "https://www.mahafire.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default:
      "Fire Safety Company in Chhatrapati Sambhajinagar | Maha Fire",
    template: "%s | Maha Fire & Safety Solutions",
  },

  description:
    "Maha Fire & Safety Solutions provides fire protection systems, fire safety audits, installation, maintenance and industrial safety solutions in Maharashtra.",

  applicationName: "Maha Fire & Safety Solutions",

  keywords: [
    "fire safety company in Chhatrapati Sambhajinagar",
    "fire fighting contractors in Aurangabad",
    "fire safety services in Waluj MIDC",
    "fire protection systems Maharashtra",
    "industrial fire safety",
    "fire extinguisher supplier",
    "fire alarm installation",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Maha Fire & Safety Solutions",
    description:
      "Complete fire protection and industrial safety solutions in Maharashtra.",
    url: SITE_URL,
    siteName: "Maha Fire & Safety Solutions",
    locale: "en_IN",
    type: "website",
    images: ["/images/og-image.jpg"],
  },

  twitter: {
    card: "summary_large_image",
    title: "Maha Fire & Safety Solutions",
    description:
      "Professional fire protection and industrial safety solutions.",
    images: ["/images/og-image.jpg"],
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
    <html lang="en">
      <body>
         <LocalBusinessSchema />
        <Navbar/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}