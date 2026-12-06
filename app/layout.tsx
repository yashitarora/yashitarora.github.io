import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { PropsWithChildren } from "react";
import { siteConfig } from "@/config";
import "./globals.css";

// Include the controller in the static export so search never waits for a script request.
const searchController = readFileSync(
  join(process.cwd(), "lib/portfolio-search.js"),
  "utf8",
);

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
        <script dangerouslySetInnerHTML={{ __html: searchController }} />
        <a href="#projects" className="skip-link">
          Skip to projects
        </a>
        {children}
      </body>
    </html>
  );
}
