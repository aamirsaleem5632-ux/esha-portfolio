"use client";

import { useRef, useState, type FormEvent, type MouseEvent } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Copy,
  Check,
  ArrowRight,
  Globe,
  Sparkles,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";
import { PROFILE } from "@/data/portfolio";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [spot, setSpot] = useState({ x: 50, y: 50 });

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const handleGetInTouch = () => {
    nameInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => nameInputRef.current?.focus(), 300);
  };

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
      setStatus({ type: "error", text: "Please enter a short subject." });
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
          text: data.error || "Unable to send your message right now. Please try again.",
        });
      } else {
        setStatus({
          type: "success",
          text: data.message || `Thank you! Your message has been sent to ${PROFILE.email}.`,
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
    <section
      id="contact"
      onMouseMove={handleMove}
      className="relative py-20 sm:py-24 bg-[#35412d] text-[#faf6ee] overflow-hidden"
    >
      {/* Subtle cursor-following champagne-gold glow */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(500px circle at ${spot.x}% ${spot.y}%, rgba(197, 165, 106, 0.16), transparent 70%)`,
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          {/* Left Column: Headline, Actions & Direct Contact Links */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#c5a56a]/50 bg-[#faf6ee]/10 px-4 py-1.5 text-xs font-mono text-[#dfd0ae]">
              <Sparkles className="w-3.5 h-3.5 text-[#c5a56a]" />
              <span>Let&apos;s Connect</span>
            </div>

            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-[#faf6ee] leading-[1.1]">
              Let&apos;s Build Something Meaningful Together.
            </h2>

            <p className="text-sm sm:text-base text-[#dde4d7] leading-relaxed">
              I&apos;m always interested in exploring AI and AI Agent projects, web development
              collaborations, Vibe Coding discussions, and learning opportunities.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleGetInTouch}
                className="group inline-flex items-center gap-2 rounded-full bg-[#faf6ee] px-6 py-3 text-sm font-semibold text-[#1a281e] shadow-md hover:bg-[#dfd0ae] hover:-translate-y-0.5 transition-all"
              >
                <Mail className="w-4 h-4 text-[#4a5840]" />
                <span>Get in Touch</span>
                <ArrowRight className="w-4 h-4 text-[#4a5840] transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-2 rounded-full border border-[#c5a56a]/65 bg-transparent px-5 py-3 text-sm font-medium text-[#faf6ee] hover:bg-[#faf6ee]/10 hover:-translate-y-0.5 transition-all"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#dfd0ae]" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#dfd0ae]" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {/* Direct Contact Links */}
            <div className="pt-4 border-t border-[#c5a56a]/25 space-y-2.5">
              <p className="text-[11px] font-mono uppercase tracking-widest text-[#dfd0ae]">
                Direct Contact
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-[#c5a56a]/25 bg-[#283322]/75 px-3.5 py-2.5 hover:border-[#c5a56a]/70 transition-all"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Mail className="w-4 h-4 text-[#dfd0ae] shrink-0" />
                    <span className="text-xs sm:text-sm text-[#faf6ee] truncate">
                      {PROFILE.email}
                    </span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#dfd0ae] transition-transform duration-200 group-hover:translate-x-1 shrink-0" />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-[#c5a56a]/25 bg-[#283322]/75 px-3.5 py-2.5 hover:border-[#c5a56a]/70 transition-all"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <GitHubIcon className="w-4 h-4 text-[#dfd0ae] shrink-0" />
                    <span className="text-xs sm:text-sm text-[#faf6ee] truncate">
                      github.com/{PROFILE.githubHandle}
                    </span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#dfd0ae] transition-transform duration-200 group-hover:translate-x-1 shrink-0" />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-[#c5a56a]/25 bg-[#283322]/75 px-3.5 py-2.5 hover:border-[#c5a56a]/70 transition-all"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <LinkedInIcon className="w-4 h-4 text-[#dfd0ae] shrink-0" />
                    <span className="text-xs sm:text-sm text-[#faf6ee] truncate">
                      LinkedIn Profile
                    </span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#dfd0ae] transition-transform duration-200 group-hover:translate-x-1 shrink-0" />
                </a>

                <a
                  href={PROFILE.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-[#c5a56a]/25 bg-[#283322]/75 px-3.5 py-2.5 hover:border-[#c5a56a]/70 transition-all"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Globe className="w-4 h-4 text-[#dfd0ae] shrink-0" />
                    <span className="text-xs sm:text-sm text-[#faf6ee] truncate">
                      esha-portfolio-orpin.vercel.app
                    </span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#dfd0ae] transition-transform duration-200 group-hover:translate-x-1 shrink-0" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Contact Form */}
          <div className="lg:col-span-7">
            <form
              id="contact-form"
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#c5a56a]/50 bg-[#faf6ee] text-[#1a281e] p-6 sm:p-8 space-y-5 shadow-[0_20px_50px_rgba(26,40,30,0.18)]"
            >
              <div className="border-b border-[#c5a56a]/30 pb-4">
                <p className="text-[11px] font-mono uppercase tracking-widest text-[#4a5840]">
                  Send a Direct Message
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1a281e] mt-1">
                  Message {PROFILE.name}
                </h3>
              </div>

              {/* Honeypot field for spam bots */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-company">Company</label>
                <input
                  id="contact-company"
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
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#1a281e]">
                    Name
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[#c5a56a]/50 bg-[#f2ece1]/70 px-4 py-2.5 text-sm text-[#1a281e] placeholder:text-[#3f5043]/60 focus:border-[#4a5840] focus:bg-[#faf6ee] focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#1a281e]">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#c5a56a]/50 bg-[#f2ece1]/70 px-4 py-2.5 text-sm text-[#1a281e] placeholder:text-[#3f5043]/60 focus:border-[#4a5840] focus:bg-[#faf6ee] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#1a281e]">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project collaboration, AI idea, or question"
                  className="w-full rounded-xl border border-[#c5a56a]/50 bg-[#f2ece1]/70 px-4 py-2.5 text-sm text-[#1a281e] placeholder:text-[#3f5043]/60 focus:border-[#4a5840] focus:bg-[#faf6ee] focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block text-xs font-semibold text-[#1a281e]">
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
                  className="w-full rounded-xl border border-[#c5a56a]/50 bg-[#f2ece1]/70 px-4 py-2.5 text-sm text-[#1a281e] placeholder:text-[#3f5043]/60 focus:border-[#4a5840] focus:bg-[#faf6ee] focus:outline-none resize-y transition-colors"
                />
              </div>

              {status && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
                    status.type === "success"
                      ? "border-[#4a5840]/40 bg-[#dde4d7]/75 text-[#1a281e]"
                      : "border-rose-700/35 bg-rose-50 text-rose-900"
                  }`}
                >
                  {status.type === "success" ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#35412d]" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-700" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#4a5840] px-7 py-3.5 text-sm font-medium text-[#faf6ee] hover:bg-[#35412d] disabled:opacity-60 transition-all"
              >
                <Send className="w-4 h-4 text-[#dfd0ae]" />
                <span>{submitting ? "Sending Message..." : "Send Message"}</span>
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
