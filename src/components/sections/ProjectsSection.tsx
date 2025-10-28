import { ArrowUpRight, Github } from "lucide-react";
import Link from "next/link";
import { projects } from "@/lib/data";

export function ProjectsSection() {
  return (
    <section id="projects" className="space-y-8">
      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-widest text-secondary">Featured Projects</p>
        <h2 className="text-3xl font-bold text-white sm:text-4xl">Selected work building measurable business impact.</h2>
      </header>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className="fade-border group flex h-full flex-col rounded-3xl border border-white/5 bg-slate-900/40 p-6 transition hover:border-white/10 hover:bg-slate-900/60"
          >
            <div className="flex items-center justify-between text-xs uppercase tracking-widest text-slate-400">
              <span>{project.year}</span>
              <div className="flex items-center gap-3">
                <Link
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-slate-300 transition hover:text-white"
                >
                  Visit
                  <ArrowUpRight className="size-3" />
                </Link>
                {project.github ? (
                  <Link
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-slate-300 transition hover:text-white"
                  >
                    <Github className="size-3" />
                    Code
                  </Link>
                ) : null}
              </div>
            </div>
            <h3 className="mt-4 text-2xl font-semibold text-white">{project.title}</h3>
            <p className="mt-3 text-sm text-slate-300">{project.description}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2">
                  <span className="mt-1 size-1.5 rounded-full bg-secondary" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2 text-xs">
              {project.tech.map((tech) => (
                <span key={tech} className="rounded-full bg-white/5 px-3 py-1 text-slate-300">
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
