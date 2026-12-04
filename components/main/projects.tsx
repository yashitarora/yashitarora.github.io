import { ProjectCard } from "@/components/sub/project-card";
import { PROJECTS } from "@/constants";

export const Projects = () => (
  <section id="projects" aria-labelledby="work-title" className="flex flex-col items-center justify-center px-5 py-20 md:px-10">
    <div id="work" className="text-center">
      <h2 id="work-title" className="bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text py-20 text-[40px] font-semibold text-transparent">Selected Projects</h2>
    </div>
    <div className="grid w-full gap-10 md:grid-cols-3">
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
