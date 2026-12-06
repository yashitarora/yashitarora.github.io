import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4173";
const devices = [
  { name: "desktop", viewport: { width: 1440, height: 900 }, isMobile: false },
  { name: "mobile", viewport: { width: 390, height: 844 }, isMobile: true },
];

export default defineConfig({
  testDir: "./tests",
  outputDir: ".next/test-results",
  reporter: "list",
  use: { baseURL, browserName: "chromium" },
  projects: devices.flatMap(({ name, viewport, isMobile }) =>
    ["no-preference", "reduce"].map((reducedMotion) => ({
      name: name + " / motion=" + reducedMotion,
      use: { viewport, isMobile, hasTouch: isMobile, reducedMotion },
    })),
  ),
  webServer: {
    command: "python3 -m http.server 4173 --bind 127.0.0.1 --directory out",
    url: baseURL + "/index.html",
  },
});
