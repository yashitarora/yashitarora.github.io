import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { PropsWithChildren } from "react";
import { siteConfig } from "@/config";
import "./globals.css";

const inter = localFont({
  src: "../public/fonts/inter-latin.woff2",
  weight: "100 900",
  display: "swap",
});
export const viewport: Viewport = { themeColor: "#080808" };
export const metadata: Metadata = siteConfig;

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <a href="#projects" className="skip-link">
          Skip to projects
        </a>
        {children}
      </body>
    </html>
  );
}
