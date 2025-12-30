import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Lenis from "lenis";
import LenisSmoothScroll from "./components/SmoothScroll/Lenis";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Image-Prallax-Scroll-Effect",
  description: "Smooth image prallax scroll effect using NextJs, GSAP and Lenis",
  authors: [{name: "Abhishek Khanzode (Webdevwithabhi)", url: "https://webdevwithabhi.in"}],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LenisSmoothScroll />
        {children}
      </body>
    </html>
  );
}
