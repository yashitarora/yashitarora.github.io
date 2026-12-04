import { Experience } from "@/components/main/experience";
import { Hero } from "@/components/main/hero";
import { Projects } from "@/components/main/projects";
import { Skills } from "@/components/main/skills";

export default function Home() {
  return (
    <main id="main" className="relative w-full">
      <Hero />
      <Skills />
      <Projects />
      <Experience />
    </main>
  );
}
