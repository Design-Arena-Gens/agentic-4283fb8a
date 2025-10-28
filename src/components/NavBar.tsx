"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "timeline", label: "Timeline" },
  { id: "contact", label: "Contact" }
];

export function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 flex justify-center transition-all duration-300",
        scrolled ? "bg-slate-950/90 backdrop-blur shadow-lg" : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="#hero" className="font-mono text-xs uppercase tracking-widest text-slate-300">
          &lt;AM/&gt;
        </Link>
        <div className="hidden gap-1 rounded-full border border-white/10 bg-slate-900/60 px-3 py-1 text-sm shadow-glow sm:flex">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="rounded-full px-3 py-2 text-xs font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              {section.label}
            </a>
          ))}
        </div>
        <Link
          href="#contact"
          className="rounded-full bg-primary px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary-foreground shadow-glow transition hover:bg-primary/80"
        >
          Let’s talk
        </Link>
      </nav>
    </header>
  );
}
