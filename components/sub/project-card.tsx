import Image from "next/image";
import type { PortfolioProject } from "@/constants";

export const ProjectCard = ({ project }: { project: PortfolioProject }) => (
  <article id={project.title.toLowerCase()} className="project-card flex h-full flex-col overflow-hidden rounded-xl border border-[#442a6880] bg-[#100925d9]">
    <Image src={project.image} alt={project.imageAlt} width={720} height={350} className="project-image w-full border-b border-[#442a6880] object-cover" />
    <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-wider text-purple-200">{project.category}</p>
      <h3 className="text-2xl font-semibold">{project.title}</h3>
      <p className="text-gray-300">{project.description}</p>
      <p className="text-sm font-medium text-gray-300">{project.stack}</p>
      {project.link && <a className="mt-auto w-fit pt-1 text-sm text-purple-200 underline" href={project.link}>View {project.title} on GitHub</a>}
    </div>
  </article>
);
