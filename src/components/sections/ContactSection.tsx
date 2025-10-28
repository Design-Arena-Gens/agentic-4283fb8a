import { ContactForm } from "@/components/ContactForm";

export function ContactSection() {
  return (
    <section id="contact" className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
      <div className="space-y-4">
        <p className="text-sm font-semibold uppercase tracking-widest text-secondary">Let’s collaborate</p>
        <h2 className="text-3xl font-bold text-white sm:text-4xl">Ready to build something people love?</h2>
        <p className="text-sm text-slate-300">
          Whether you need a principal engineer to lead your next product bet or a partner to unblock a critical launch, I’d
          love to learn more. Include timelines, success metrics, and teams involved for the fastest response.
        </p>
      </div>
      <div className="fade-border rounded-3xl border border-white/5 bg-slate-900/40 p-6 sm:p-8">
        <ContactForm />
      </div>
    </section>
  );
}
