import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ADS INNOVATION | You Imagine We Deliver | Industrial Automation & IIoT 5.0",
  description:
    "One solution for modern industries. Trading parts, machine overhaul services, electronic card repair, auxiliary equipments, turnkey seat lines, and Works with IIoT 5.0. Located in Ballabgarh, Faridabad.",
  keywords: [
    "ADS INNOVATION",
    "You Imagine We Deliver",
    "Ballabgarh Faridabad industrial parts",
    "IIoT 5.0",
    "industrial automation",
    "electronic card repair",
    "moulding machine retro fitment",
    "auxiliary equipment",
    "hydraulic power pack",
    "chiller",
    "MTC",
    "pneumatics hydraulics",
    "safety PPE"
  ],
  authors: [{ name: "ADS INNOVATION" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-brand-dark-950 text-slate-100 antialiased selection:bg-brand-green selection:text-white">
        {children}
      </body>
    </html>
  );
}
