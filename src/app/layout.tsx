import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import SystemHUD from "@/components/SystemHUD";
import VideoBackground from "@/components/VideoBackground";
import { AnimatePresence } from "framer-motion";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RobCore | Engineering Structured Intelligence",
  description: "Digital systems architected for complexity, performance, and scale.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${mono.variable} antialiased`}
      >
        <VideoBackground />
        <div className="fixed-grid-overlay" />
        <SystemHUD />
        <Navbar />
        <AnimatePresence mode="wait">
          {children}
        </AnimatePresence>
      </body>
    </html>
  );
}
