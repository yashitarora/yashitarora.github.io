"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { usePortfolioMotion } from "@/components/sub/motion-provider";

type SkillDataProviderProps = {
  name: string;
  image?: string;
  abbreviation?: string;
  index: number;
};

export const SkillDataProvider = ({ name, image, abbreviation, index }: SkillDataProviderProps) => {
  const { enabled } = usePortfolioMotion();
  return (
    <motion.li
      initial={false}
      whileInView={enabled ? { y: [5, 0] } : undefined}
      viewport={{ once: true }}
      transition={{ delay: index * 0.035, duration: 0.28 }}
      className="skill-tile flex min-h-[88px] flex-col items-center justify-center gap-1.5 rounded-xl border border-[#885bd257] bg-[#120b2bd6] p-2 text-sm"
    >
      {image
        ? <Image src={`/skills/${image}`} width={40} height={40} alt="" className="h-9 w-9 object-contain" />
        : <span aria-hidden="true" className="grid h-9 place-items-center font-mono text-lg text-purple-200">{abbreviation}</span>}
      <span>{name}</span>
    </motion.li>
  );
};
