import type { Metadata, Viewport } from "next";
import type { PropsWithChildren } from "react";

import { Footer } from "@/components/main/footer";
import { Navbar } from "@/components/main/navbar";
import { StarsCanvas } from "@/components/main/star-background";
import { MotionProvider } from "@/components/sub/motion-provider";
import { siteConfig } from "@/config";

import "./globals.css";

export const viewport: Viewport = { themeColor: "#030014" };
export const metadata: Metadata = siteConfig;

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <body className="isolate min-h-screen overflow-x-hidden bg-[#030014] text-gray-100">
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
