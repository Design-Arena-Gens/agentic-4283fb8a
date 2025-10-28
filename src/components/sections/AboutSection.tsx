export function AboutSection() {
  return (
    <section id="about" className="space-y-6">
      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-widest text-secondary">About</p>
        <h2 className="text-3xl font-bold text-white sm:text-4xl">I translate ambiguous ideas into resilient digital products.</h2>
      </header>
      <div className="grid gap-6 text-base leading-relaxed text-slate-300 md:grid-cols-2">
        <p>
          Over the past eight years I’ve led cross-functional teams shipping mission-critical platforms across commerce, music
          intelligence, and climate tech. My work blends product strategy, empathetic leadership, and deep technical craft to
          build experiences people genuinely enjoy using.
        </p>
        <p>
          I thrive in environments where design and engineering work together. I obsess over developer experience, accessible
          design systems, and instrumentation that keeps teams shipping at high velocity with confidence.
        </p>
      </div>
    </section>
  );
}
