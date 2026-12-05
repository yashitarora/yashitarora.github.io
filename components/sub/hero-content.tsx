"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import Image from "next/image";
import { PROFILE } from "@/constants";
import { usePortfolioMotion } from "@/components/sub/motion-provider";

import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";

export const HeroContent = () => {
  const { enabled } = usePortfolioMotion();
  return (
    <motion.div
      initial={enabled ? "hidden" : false}
      animate="visible"
      className="z-[20] flex min-h-[min(48rem,100svh)] w-full items-start px-[clamp(1.25rem,12vw,5rem)] pt-40 md:mt-40 md:min-h-0 md:items-center md:justify-center md:px-20 md:pt-0"
    >
      <div className="h-full w-full flex flex-col gap-5 justify-center m-auto text-start">
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-[7px] border border-[#7042f88b] opacity-[0.9]"
        >
          <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
          <span className="Welcome-text text-[13px]">
            Software engineering and applied ML
          </span>
        </motion.div>

        <motion.h1 id="hero-title"
          variants={slideInFromLeft(0.5)}
          className="flex flex-col gap-6 mt-6 text-[clamp(2.25rem,12vw,3.75rem)] leading-none md:text-6xl font-normal text-white max-w-[600px] w-auto h-auto"
        >
          <span>
            Hi, I’m<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              Yashit Arora.
            </span>
          </span>
        </motion.h1>

        <motion.p
          variants={slideInFromLeft(0.8)}
          className="text-lg text-gray-400 my-5 max-w-[600px]"
        >
          I study Computer Science at Thapar and build full-stack applications,
          forecasting systems, and tools that make model results easier to review.
        </motion.p>

        <motion.div
          variants={slideInFromLeft(1)}
          className="flex flex-wrap gap-3"
        >
          <a href="#projects" className="button-primary rounded-lg px-4 py-2 text-center text-white">
            Explore my projects
          </a>
          <a href={PROFILE.resume} className="rounded-lg border border-purple-300/50 px-4 py-2 text-center text-white hover:bg-purple-900/40">
            Resume (PDF)
          </a>
        </motion.div>
      </div>

      <motion.div
        variants={slideInFromRight(0.8)}
        className="hidden w-full items-center justify-center md:flex"
      >
        <Image
          src="/hero-bg.svg"
          alt=""
          height={650}
          width={650}
          draggable={false}
          className="select-none"
        />
      </motion.div>
    </motion.div>
  );
};
