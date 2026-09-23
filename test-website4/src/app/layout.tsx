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
  title: "Porsche 992 GT3 R — Midnight Racing Simulator",
  description:
    "Next-generation browser-based 3D car simulator featuring the Porsche 992 GT3 R on a midnight wet Grand Prix circuit with volumetric xenon headlights, glowing carbon-ceramic brake rotors, and realistic physics.",
  keywords: [
    "Porsche 992 GT3 R",
    "3D car game",
    "WebGL racing simulator",
    "Three.js car physics",
    "volumetric lighting",
    "drift game",
  ],
  authors: [{ name: "Porsche Virtual Motorsport" }],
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
