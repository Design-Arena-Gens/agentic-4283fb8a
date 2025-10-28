import { timeline } from "@/lib/data";

export function TimelineSection() {
  return (
    <section id="timeline" className="space-y-8">
      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-widest text-secondary">Highlights</p>
        <h2 className="text-3xl font-bold text-white sm:text-4xl">Moments that shaped my craft.</h2>
      </header>
      <ol className="relative border-l border-white/10 pl-6">
        {timeline.map((event) => (
          <li key={event.title} className="mb-8 last:mb-0">
            <div className="absolute -left-[7px] mt-1 size-3 rounded-full border border-white/20 bg-primary" />
            <time className="text-xs uppercase tracking-widest text-slate-400">{event.date}</time>
            <h3 className="mt-2 text-xl font-semibold text-white">{event.title}</h3>
            <p className="mt-2 text-sm text-slate-300">{event.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
