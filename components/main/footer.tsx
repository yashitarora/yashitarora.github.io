import { PROFILE } from "@/constants";

export const Footer = () => (
  <footer id="contact" className="relative border-t border-purple-300/15 bg-[#0e071fb0]">
    <div className="site-wrap flex flex-wrap items-end justify-between gap-7 py-9">
      <div>
        <h2 className="text-2xl font-semibold">Get in touch</h2>
        <p className="mt-2 text-sm text-gray-300">Open to software engineering and applied ML internships.</p>
      </div>
      <nav aria-label="Contact links" className="flex flex-wrap gap-4 text-sm font-medium">
        <a className="nav-link" href={PROFILE.email}>Email</a>
        <a className="nav-link" href={PROFILE.github}>GitHub</a>
        <a className="nav-link" href={PROFILE.linkedin}>LinkedIn</a>
      </nav>
    </div>
  </footer>
);
