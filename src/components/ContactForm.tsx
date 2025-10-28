"use client";

import { FormEvent, useState } from "react";
import { Loader2, Send } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  message: string;
}

const initialState: FormState = {
  name: "",
  email: "",
  message: ""
};

export function ContactForm() {
  const [formState, setFormState] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState<string>("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState)
      });

      if (!response.ok) {
        throw new Error("Something went wrong");
      }

      setStatus("success");
      setFeedback("Thanks for reaching out! I’ll respond within two business days.");
      setFormState(initialState);
    } catch (error) {
      console.error(error);
      setStatus("error");
      setFeedback("Unable to send message right now. Please email hello@alexmorgan.dev instead.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="text-xs uppercase tracking-widest text-slate-400">
          Name
        </label>
        <input
          id="name"
          type="text"
          required
          value={formState.name}
          onChange={(event) => setFormState((state) => ({ ...state, name: event.target.value }))}
          className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-primary"
          placeholder="Jane Doe"
        />
      </div>
      <div>
        <label htmlFor="email" className="text-xs uppercase tracking-widest text-slate-400">
          Email
        </label>
        <input
          id="email"
          type="email"
          required
          value={formState.email}
          onChange={(event) => setFormState((state) => ({ ...state, email: event.target.value }))}
          className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-primary"
          placeholder="you@company.com"
        />
      </div>
      <div>
        <label htmlFor="message" className="text-xs uppercase tracking-widest text-slate-400">
          Project details
        </label>
        <textarea
          id="message"
          required
          value={formState.message}
          onChange={(event) => setFormState((state) => ({ ...state, message: event.target.value }))}
          rows={5}
          className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-primary"
          placeholder="Tell me about the product, audience, and desired outcomes."
        />
      </div>
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-secondary-foreground transition hover:bg-secondary/80 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "loading" ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />} Send message
      </button>
      {feedback ? (
        <p
          className={
            status === "success"
              ? "text-sm text-emerald-300"
              : status === "error"
              ? "text-sm text-red-300"
              : "text-sm text-slate-300"
          }
        >
          {feedback}
        </p>
      ) : null}
    </form>
  );
}
