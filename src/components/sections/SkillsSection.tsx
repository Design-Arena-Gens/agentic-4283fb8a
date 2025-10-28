import { skillCategories } from "@/lib/data";

export function SkillsSection() {
  return (
    <section id="skills" className="space-y-8">
      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-widest text-secondary">Capabilities</p>
        <h2 className="text-3xl font-bold text-white sm:text-4xl">Balanced across product sense, platform expertise, and team leadership.</h2>
      </header>
      <div className="grid gap-6 md:grid-cols-3">
        {skillCategories.map((category) => (
          <article key={category.category} className="rounded-3xl border border-white/5 bg-slate-900/40 p-6">
            <h3 className="text-lg font-semibold text-white">{category.category}</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {category.skills.map((skill) => (
                <li key={skill} className="flex items-center gap-3">
                  <span className="size-1.5 rounded-full bg-primary" />
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
