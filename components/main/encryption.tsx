"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import { MotionVideo } from "@/components/sub/motion-provider";
import { slideInFromTop } from "@/lib/motion";

export const Encryption = () => {
  return (
    <section id="experience" aria-labelledby="experience-title" className="isolate flex flex-row relative items-center justify-center min-h-screen w-full h-full">
      <div className="absolute w-auto h-auto top-0 z-[5]">
        <motion.h2 id="experience-title"
          variants={slideInFromTop}
          className="text-[40px] font-medium text-center text-gray-200"
        >
          Forecasting{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
            &
          </span>{" "}
          validation.
        </motion.h2>
      </div>

      <div className="flex flex-col items-center justify-center translate-y-[-50px] absolute z-[20] w-auto h-auto">
        <div className="flex flex-col items-center group cursor-pointer w-auto h-auto">
          <Image
            src="/lock-top.png"
            alt=""
            width={50}
            height={50}
            className="translate-y-5 transition-all duration-200 group-hover:translate-y-11"
          />
          <Image
            src="/lock-main.png"
            alt=""
            width={70}
            height={70}
            className="z-10"
          />
        </div>

        <div className="Welcome-box px-[15px] py-[4px] z-[20] border my-[20px] border-[#7042F88B] opacity-[0.9]">
          <p className="Welcome-text text-[12px]">NES Technologies · AI/ML internship</p>
        </div>
      </div>

      <div className="absolute z-[20] bottom-[10px] px-[5px]">
        <div className="cursive text-[20px] font-medium text-center text-gray-300">
          Reduced load forecasting MAPE from 11.84% to 6.23%.
        </div>
      </div>

      <div className="absolute inset-x-0 -z-10 flex w-full justify-center" aria-hidden="true">
        <MotionVideo src="/videos/encryption-bg.webm" className="aspect-video h-auto w-full" />
      </div>
    </section>
  );
};
