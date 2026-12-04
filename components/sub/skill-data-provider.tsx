"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useInView } from "react-intersection-observer";
import { usePortfolioMotion } from "@/components/sub/motion-provider";

type SkillDataProviderProps = { name: string; image?: string; abbreviation?: string; index: number };

export const SkillDataProvider = ({ name, image, abbreviation, index }: SkillDataProviderProps) => {
  const { ref, inView } = useInView({ triggerOnce: true });
  const { enabled } = usePortfolioMotion();
  return (
    <motion.li
      ref={ref}
      initial={enabled ? "hidden" : false}
      variants={{hidden:{opacity:0},visible:{opacity:1}}}
      animate={inView || !enabled ? "visible" : "hidden"}
      transition={{ delay: enabled ? index * 0.1 : 0 }}
      className="grid h-14 w-14 place-items-center md:h-[90px] md:w-[84px]"
    >
      {image
        ? <Image src={`/skills/${image}`} width={64} height={64} alt={name} className="h-12 w-12 object-contain md:h-20 md:w-20" />
        : <span title={name} className="rounded-xl border border-purple-300/30 bg-[#281947] px-3 py-2 font-mono text-lg text-purple-100"><span className="sr-only">{name}</span><span aria-hidden="true">{abbreviation}</span></span>}
    </motion.li>
  );
};
