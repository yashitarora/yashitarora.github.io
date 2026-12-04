import { SkillDataProvider } from "@/components/sub/skill-data-provider";
import { SkillText } from "@/components/sub/skill-text";
import { MotionVideo } from "@/components/sub/motion-provider";
import { SKILL_DATA } from "@/constants";

export const Skills = () => (
  <section id="skills" aria-labelledby="skills-title" className="section-spacing skills-section relative isolate overflow-hidden">
    <MotionVideo src="/videos/skills-bg.webm" className="skills-video" />
    <div className="site-wrap relative text-center">
      <SkillText />
      <ul className="mx-auto mt-7 grid w-full max-w-3xl grid-cols-3 gap-3 sm:grid-cols-5">
        {SKILL_DATA.map((skill, index) => <SkillDataProvider key={skill.name} {...skill} index={index} />)}
      </ul>
    </div>
  </section>
);
