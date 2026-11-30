import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://adsinnovation.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ADS INNOVATION | You Imagine We Deliver | Industrial Automation & IIoT 5.0",
    template: "%s | ADS INNOVATION",
  },
  description:
    "One comprehensive solution for modern industries. Precision parts trading, heavy machine overhaul, electronic card repair, auxiliary equipments, turnkey seat lines, and Works with IIoT 5.0 in Ballabgarh, Faridabad.",
  keywords: [
    "ADS INNOVATION",
    "adsinnovation.in",
    "You Imagine We Deliver",
    "Ballabgarh Faridabad industrial parts",
    "IIoT 5.0 smart factory",
    "industrial automation",
    "electronic card repair lab",
    "moulding machine retro fitment",
    "auxiliary equipment",
    "hydraulic power pack",
    "chiller",
    "MTC",
    "pneumatics hydraulics",
    "cutting tools carbide",
    "industrial safety PPE"
  ],
  authors: [{ name: "ADS INNOVATION", url: siteUrl }],
  creator: "ADS INNOVATION",
  publisher: "ADS INNOVATION",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "ADS INNOVATION",
    title: "ADS INNOVATION | You Imagine We Deliver | Industrial Automation & IIoT 5.0",
    description:
      "One solution for modern industries. Sourcing genuine parts, machine servicing, electronic PCB overhaul, and Works with IIoT 5.0.",
    images: [
      {
        url: "/images/ads-logo.jpg",
        width: 600,
        height: 416,
        alt: "ADS INNOVATION - You Imagine We Deliver",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ADS INNOVATION | Industrial Automation & IIoT 5.0",
    description: "One solution for modern industries. You Imagine We Deliver.",
    images: ["/images/ads-logo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080d17",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="bg-brand-dark-950 text-slate-100 antialiased selection:bg-brand-green selection:text-white">
        {children}
      </body>
    </html>
  );
}
