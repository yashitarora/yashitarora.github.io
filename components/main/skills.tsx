import { SkillDataProvider } from "@/components/sub/skill-data-provider";
import { SkillText } from "@/components/sub/skill-text";
import { MotionVideo } from "@/components/sub/motion-provider";
import { SKILL_ROWS } from "@/constants";

export const Skills = () => (
  <section id="skills" aria-labelledby="skills-title" className="relative isolate flex h-full scale-90 flex-col items-center gap-3 overflow-hidden py-20 md:min-h-[57.625rem]">
    <SkillText />
    {SKILL_ROWS.map((row, rowIndex) => (
      <ul key={rowIndex} className="mt-4 flex flex-wrap items-center justify-around gap-5">
        {row.map((skill, index) => <SkillDataProvider key={skill.name} {...skill} index={index} />)}
      </ul>
    ))}
    <div className="absolute inset-0 -z-10 flex items-center justify-center opacity-30" aria-hidden="true">
      <MotionVideo src="/videos/skills-bg.webm" className="aspect-[1440/670] h-auto w-full" />
    </div>
  </section>
);
