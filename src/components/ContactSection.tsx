"use client";

import { useState, type FormEvent } from "react";
import { MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { GitHubIcon } from "@/components/Icons";
import { PROFILE } from "@/data/portfolio";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus(null);

    if (name.trim().length < 2) {
      setStatus({ type: "error", text: "Please enter your name (at least 2 characters)." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }
    if (subject.trim().length < 2) {
      setStatus({ type: "error", text: "Please add a short subject." });
      return;
    }
    if (message.trim().length < 10) {
      setStatus({ type: "error", text: "Please write a message of at least 10 characters." });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, company }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };

      if (!res.ok || !data.ok) {
        setStatus({
          type: "error",
          text: data.error || "Unable to submit your message right now. Please try again.",
        });
      } else {
        setStatus({
          type: "success",
          text: data.message || "Thank you! Your message has been received.",
        });
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error while sending your message. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 border-t border-white/8 bg-[#0c0c12]/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-mono uppercase tracking-widest text-pink-400">Contact</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Let&apos;s connect &amp; build together.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Open to learning opportunities, collaborative AI-assisted projects, and feedback from
              instructors, developers, and recruiters.
            </p>
          </div>

          <div className="space-y-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#111118] p-4 hover:border-pink-400/40 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-400/25 flex items-center justify-center text-pink-300 shrink-0">
                <GitHubIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-mono text-zinc-400">GitHub</p>
                <p className="text-sm font-semibold text-white">@{PROFILE.githubHandle}</p>
              </div>
            </a>

            <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#111118] p-4">
              <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-400/25 flex items-center justify-center text-pink-300 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-mono text-zinc-400">Location</p>
                <p className="text-sm font-semibold text-white">{PROFILE.location}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-white/10 bg-[#111118] p-6 sm:p-8 space-y-5 shadow-2xl"
          >
            {/* Honeypot field for spam bots */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="company">Company</label>
              <input
                id="company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-300">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Sara Khan"
                  className="w-full rounded-xl border border-white/10 bg-[#09090d] px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-pink-400/60 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-[#09090d] px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-pink-400/60 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-subject" className="block text-xs font-medium text-zinc-300">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Project collaboration, feedback, or opportunity"
                className="w-full rounded-xl border border-white/10 bg-[#09090d] px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-pink-400/60 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here..."
                className="w-full rounded-xl border border-white/10 bg-[#09090d] px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-pink-400/60 focus:outline-none resize-y"
              />
            </div>

            {status && (
              <div
                role="status"
                aria-live="polite"
                className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs ${
                  status.type === "success"
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
                    : "border-rose-500/30 bg-rose-500/10 text-rose-200"
                }`}
              >
                {status.type === "success" ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{status.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-400 to-rose-400 px-6 py-3 text-sm font-semibold text-zinc-950 hover:brightness-110 disabled:opacity-60 transition-all"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? "Sending..." : "Send Message"}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
