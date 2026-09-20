import type { Metadata, Viewport } from "next";
import { Syne, Manrope, Space_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#080808",
};

export const metadata: Metadata = {
  title: "MORPH 01 — Light, Given Form",
  description:
    "A programmable kinetic light sculpture engineered at the intersection of haute horlogerie, brutalist architecture, and optoelectronic physics. Machined aluminium, smoked borosilicate glass, articulating light blades.",
  keywords: [
    "programmable light sculpture",
    "architectural lighting",
    "industrial design",
    "kinetic light",
    "MORPH 01",
    "collectible design",
  ],
  authors: [{ name: "MORPH Ateliers" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${manrope.variable} ${spaceMono.variable} scroll-smooth antialiased`}
    >
      <body className="bg-canvas text-bone font-body selection:bg-bone selection:text-canvas overflow-x-hidden min-h-screen">
        {children}
      </body>
    </html>
  );
}
