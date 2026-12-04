import { ProjectCard } from "@/components/sub/project-card";
import { PROJECTS } from "@/constants";

export const Projects = () => (
  <section id="work" aria-labelledby="work-title" className="site-wrap section-spacing">
    <div className="text-center">
      <h2 id="work-title" className="gradient-heading section-title">Selected Projects</h2>
      <p className="mt-3 text-gray-300">Full-stack development, applied ML research, and computer vision.</p>
    </div>
    <div className="mt-8 grid gap-5 md:grid-cols-2">
      {PROJECTS.map(project => <ProjectCard key={project.title} project={project} />)}
    </div>
    <aside className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#442a6880] bg-[#100925b0] p-5">
      <div>
        <h3 className="font-semibold">More work</h3>
        <p className="mt-1 text-gray-300">EmotionSense achieved 86.38% accuracy and 0.8144 macro F1 on a six-class emotion test split.</p>
      </div>
      <a href="https://github.com/yashitarora/nlp-emotion-app" className="text-purple-200 underline">View EmotionSense</a>
    </aside>
  </section>
);
