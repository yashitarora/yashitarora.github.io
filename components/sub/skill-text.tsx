"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import { slideInFromLeft, slideInFromRight, slideInFromTop } from "@/lib/motion";
import { usePortfolioMotion } from "@/components/sub/motion-provider";

export const SkillText = () => {
  const { enabled } = usePortfolioMotion();
  return (
    <motion.div initial={enabled ? "hidden" : false} whileInView="visible" viewport={{ once: true }} className="flex w-full flex-col items-center justify-center">
      <motion.div variants={slideInFromTop} className="Welcome-box border border-[#7042f88b] px-[7px] py-[8px]">
        <SparklesIcon aria-hidden="true" className="mr-[10px] h-5 w-5 text-[#b49bff]" />
        <span className="Welcome-text text-[13px]">Software engineering toolkit</span>
      </motion.div>
      <motion.h2 id="skills-title" variants={slideInFromLeft(0.5)} className="mb-[15px] mt-[10px] text-center text-[30px] font-medium text-white">
        Tools I build with.
      </motion.h2>
      <motion.p variants={slideInFromRight(0.5)} className="cursive mb-10 mt-[10px] text-center text-[20px] text-gray-200">
        Full-stack development and applied machine learning.
      </motion.p>
    </motion.div>
  );
};
