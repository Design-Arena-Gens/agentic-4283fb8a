import { experiences } from "@/lib/data";

export function ExperienceSection() {
  return (
    <section id="experience" className="space-y-8">
      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-widest text-secondary">Experience</p>
        <h2 className="text-3xl font-bold text-white sm:text-4xl">Operating at principal level across product, platform, and people.</h2>
      </header>
      <div className="space-y-6">
        {experiences.map((experience) => (
          <article
            key={experience.company}
            className="fade-border rounded-3xl border border-white/5 bg-slate-900/40 p-6 transition hover:border-white/10 hover:bg-slate-900/60 sm:p-8"
          >
            <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-xl font-semibold text-white">{experience.role}</h3>
                <p className="text-sm text-slate-400">{experience.company}</p>
              </div>
              <div className="text-xs uppercase tracking-wider text-slate-400">
                {experience.period} · {experience.location}
              </div>
            </header>
            <p className="mt-4 text-sm text-slate-300">{experience.description}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              {experience.achievements.map((achievement) => (
                <li key={achievement} className="flex items-start gap-2">
                  <span className="mt-1 size-1.5 rounded-full bg-primary" />
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {experience.tech.map((tech) => (
                <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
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
