import Image from "next/image";
import type { PortfolioProject } from "@/constants";

export const ProjectCard = ({ project }: { project: PortfolioProject }) => (
  <article id={project.title.toLowerCase()} className="project-card flex h-full flex-col overflow-hidden rounded-lg border border-[#2a0e61] shadow-lg">
    <Image src={project.image} alt={project.imageAlt} width={720} height={350} className="aspect-video w-full object-cover" />
    <div className="flex flex-1 flex-col gap-2 p-4">
      <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
      <p className="text-xs font-semibold uppercase tracking-wider text-purple-200">{project.category}</p>
      <p className="text-gray-300">{project.description}</p>
      <p className="text-sm font-medium text-gray-300">{project.stack}</p>
      {project.verification && (
        <div className="mt-2 rounded-md border border-purple-400/25 bg-purple-950/30 p-3">
          {project.verification.badge && (
            <a className="mb-2 block w-fit" href={project.verification.report}>
              <Image src={project.verification.badge} alt={`${project.title} GitHub Actions status on main`} width={133} height={20} unoptimized className="h-5 w-auto" />
            </a>
          )}
          <a href={project.verification.report} className="text-sm font-semibold text-purple-200 underline underline-offset-2">
            {project.verification.result}
          </a>
          <p className="mt-1 text-sm text-gray-300">{project.verification.description}</p>
          {project.verification.additionalCheck && (
            <a href={project.verification.additionalCheck.href} className="mt-2 block w-fit text-sm font-semibold text-purple-200 underline underline-offset-2">
              {project.verification.additionalCheck.label}
            </a>
          )}
        </div>
      )}
      {project.website && (
        <a className="button-primary mt-1 w-fit rounded-md px-3 py-2 text-sm font-semibold text-white" href={project.website}>
          Visit {project.title} website
        </a>
      )}
      {project.link && <a className="mt-auto w-fit pt-1 text-sm text-purple-200 underline" href={project.link}>View {project.title} on GitHub</a>}
    </div>
  </article>
);
