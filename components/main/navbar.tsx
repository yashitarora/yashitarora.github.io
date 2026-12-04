"use client";

import { useState } from "react";
import Link from "next/link";
import { PROFILE, NAV_LINKS, SOCIALS } from "@/constants";

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const links = (
    <>
      {NAV_LINKS.map(link => (
        <Link key={link.title} href={link.link} className="nav-link" onClick={() => setOpen(false)}>
          {link.title}
        </Link>
      ))}
      <Link href={PROFILE.sourceCode} className="nav-link" onClick={() => setOpen(false)}>Source</Link>
    </>
  );

  return (
    <header className="site-header">
      <div className="site-wrap header-inner">
        <Link href="#about-me" className="inline-flex items-center gap-3 font-semibold">
          <span className="brand-mark" aria-hidden="true">YA</span>{PROFILE.name}
        </Link>
        <nav aria-label="Main navigation" className="desktop-nav">{links}</nav>
        <div className="desktop-socials items-center gap-5">
          {SOCIALS.map(({ link, name, icon: Icon }) => (
            <Link aria-label={name} key={name} href={link} className="nav-link">
              <Icon aria-hidden="true" className="h-6 w-6" />
            </Link>
          ))}
        </div>
        <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav id="mobile-nav" aria-label="Mobile navigation" className="mobile-nav" hidden={!open}>
        {links}
        {SOCIALS.map(({ link, name }) => <Link key={name} href={link} className="nav-link">{name}</Link>)}
      </nav>
    </header>
  );
};
