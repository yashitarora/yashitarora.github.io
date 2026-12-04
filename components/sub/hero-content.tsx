"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import Image from "next/image";

import { PROFILE } from "@/constants";
import { slideInFromLeft, slideInFromRight, slideInFromTop } from "@/lib/motion";

export const HeroContent = () => {
  return (
    <div className="hero-inner grid items-center gap-4 md:grid-cols-2">
      <motion.div initial={false} animate="visible" variants={slideInFromLeft(0.18)} className="relative z-10">
        <motion.p initial={false} animate="visible" variants={slideInFromTop} className="Welcome-box gap-2 border border-[#7042f88b] px-3 py-2 text-sm text-purple-100">
          <SparklesIcon aria-hidden="true" className="h-4 w-4 text-[#b49bff]" />
          Software engineering and applied ML
        </motion.p>
        <h1 id="hero-title" className="hero-title mt-5 font-semibold leading-[1.02] tracking-tight">
          Hi, I’m <span className="hero-name gradient-heading">{PROFILE.name}.</span>
        </h1>
        <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-gray-300 sm:text-lg">
          I study Computer Science at Thapar and build full-stack applications, forecasting systems, and tools that make model results easier to review.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#work" className="button-primary rounded-lg px-5 py-3 text-sm font-semibold">Explore my projects</a>
          <a href={PROFILE.email} className="rounded-lg border border-[#8465b878] px-5 py-3 text-sm font-semibold hover:border-purple-300">Get in touch</a>
        </div>
      </motion.div>
      <motion.div initial={false} animate="visible" variants={slideInFromRight(0.25)} className="flex justify-center">
        <Image src="/hero-bg.svg" alt="" height={665} width={664} priority draggable={false} className="orbit-image select-none" />
      </motion.div>
    </div>
  );
};
