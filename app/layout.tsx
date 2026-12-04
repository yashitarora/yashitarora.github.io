import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { PropsWithChildren } from "react";

import { Footer } from "@/components/main/footer";
import { Navbar } from "@/components/main/navbar";
import { StarsCanvas } from "@/components/main/star-background";
import { MotionProvider } from "@/components/sub/motion-provider";
import { siteConfig } from "@/config";

import "./globals.css";

const inter = localFont({
  src: "../public/fonts/inter-latin.woff2",
  weight: "100 900",
  display: "swap",
});

export const viewport: Viewport = { themeColor: "#030014" };
export const metadata: Metadata = siteConfig;

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <body className={`${inter.className} isolate min-h-screen overflow-x-hidden bg-[#030014] text-gray-100`}>
        <a href="#main" className="skip-link">Skip to content</a>
        <MotionProvider>
          <StarsCanvas />
          <Navbar />
          {children}
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
