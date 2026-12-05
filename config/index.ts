import type { Metadata } from "next";
import { PROFILE } from "@/constants";

export const siteConfig: Metadata = {
  metadataBase: new URL(PROFILE.portfolio),
  title: "Yashit Arora | Machine Learning & Software Portfolio",
  description: "Software engineering and applied machine learning projects by Yashit Arora, Computer Science at Thapar.",
  alternates: { canonical: PROFILE.portfolio },
  authors: [{ name: PROFILE.name, url: PROFILE.portfolio }],
};
