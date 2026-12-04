"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import Image from "next/image";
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
      className="flex items-center justify-center flex-col-reverse px-5 pt-20 md:flex-row md:px-20 md:mt-40 md:pt-0 w-full z-[20]"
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
          className="flex flex-col gap-6 mt-6 text-4xl md:text-6xl font-normal text-white max-w-[600px] w-auto h-auto"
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

        <motion.a href="#projects"
          variants={slideInFromLeft(1)}
          className="py-2 button-primary text-center text-white cursor-pointer rounded-lg max-w-[200px]"
        >
          Explore my projects
        </motion.a>
      </div>

      <motion.div
        variants={slideInFromRight(0.8)}
        className="w-full h-full flex justify-center items-center"
      >
        <Image
          src="/hero-bg.svg"
          alt=""
          height={650}
          width={650}
          draggable={false}
          className="max-w-[270px] select-none md:max-w-full"
        />
      </motion.div>
    </motion.div>
  );
};
