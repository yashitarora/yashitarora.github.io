import { PROFILE } from "@/constants";
import { MotionToggle } from "@/components/sub/motion-provider";

const columns = [
  { title: "Portfolio", links: [{ name: "Selected projects", url: "#projects" }, { name: "Internship", url: "#experience" }] },
  { title: "Profiles", links: [{ name: "GitHub", url: PROFILE.github }, { name: "LinkedIn", url: PROFILE.linkedin }] },
  { title: "Contact", links: [{ name: "Email", url: PROFILE.email }, { name: "Site source", url: PROFILE.sourceCode }] },
];

export const Footer = () => (
  <footer id="contact" className="w-full bg-transparent p-[15px] text-gray-200 shadow-lg">
    <div className="flex w-full flex-wrap items-start justify-around gap-7 py-6">
      {columns.map(column => (
        <nav key={column.title} aria-label={column.title} className="flex min-w-[130px] flex-col items-center">
          <h2 className="text-[16px] font-bold">{column.title}</h2>
          {column.links.map(link => <a key={link.name} href={link.url} className="my-[11px] text-[15px] hover:text-purple-300">{link.name}</a>)}
        </nav>
      ))}
    </div>
    <div className="mb-[20px] flex flex-wrap items-center justify-center gap-4 text-center text-[15px]">
      <span>© {new Date().getFullYear()} {PROFILE.name}</span>
      <MotionToggle />
    </div>
  </footer>
);
