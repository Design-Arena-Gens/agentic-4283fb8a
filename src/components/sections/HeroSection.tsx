import { ArrowUpRight, Github, Linkedin, Mail, Twitter } from "lucide-react";
import Link from "next/link";
import { heroContent, socialLinks, spotlightMetrics } from "@/lib/data";

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  x: Twitter
} as const;

export function HeroSection() {
  return (
    <section id="hero" className="relative grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:items-center">
      <div className="flex flex-col gap-8">
        <span className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-slate-900/50 px-4 py-2 text-xs font-semibold tracking-wide text-slate-300">
          <span className="size-2 rounded-full bg-emerald-400" />
          {heroContent.availability}
        </span>
        <div className="space-y-6">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            {heroContent.title}
          </h1>
          <p className="max-w-2xl text-lg text-slate-300 sm:text-xl">
            {heroContent.summary}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:bg-primary/80"
            >
              Browse the work
              <ArrowUpRight className="size-4" />
            </Link>
            <Link
              href={heroContent.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-white/40 hover:text-white"
            >
              View résumé
            </Link>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          {socialLinks.map((link) => {
            const Icon = iconMap[link.icon as keyof typeof iconMap] ?? ArrowUpRight;
            return (
              <Link
                key={link.label}
                href={link.url}
                aria-label={link.label}
                target={link.url.startsWith("http") ? "_blank" : undefined}
                rel={link.url.startsWith("http") ? "noreferrer" : undefined}
                className="group flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white"
              >
                <span className="flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/5 transition group-hover:border-white/20 group-hover:bg-white/10">
                  <Icon className="size-4" />
                </span>
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
      <div className="relative isolate flex flex-col gap-4 rounded-3xl border border-white/5 bg-gradient-to-br from-white/5 to-white/0 p-8 shadow-glow">
        <div className="absolute inset-0 -z-10 rounded-3xl bg-[radial-gradient(circle_at_top_right,_rgba(99,102,241,0.3),_transparent_60%)]" />
        <div className="text-sm uppercase tracking-[0.2em] text-slate-400">Spotlight</div>
        <div className="grid gap-6">
          {spotlightMetrics.map((metric) => (
            <div key={metric.label} className="flex items-baseline justify-between">
              <span className="text-xs uppercase tracking-wider text-slate-400">{metric.label}</span>
              <span className="text-2xl font-semibold text-white">{metric.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
