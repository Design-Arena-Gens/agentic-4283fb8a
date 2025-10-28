import { socialLinks } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-slate-950/80">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-4 py-10 text-sm sm:flex-row sm:justify-between sm:px-6 lg:px-8">
        <p className="text-center text-slate-400 sm:text-left">
          © {new Date().getFullYear()} Alex Morgan. Built with compassion, TypeScript, and a splash of caffeine.
        </p>
        <div className="flex items-center gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.url}
              className="text-slate-400 transition hover:text-white"
              aria-label={link.label}
              target={link.url.startsWith("http") ? "_blank" : undefined}
              rel={link.url.startsWith("http") ? "noreferrer" : undefined}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
