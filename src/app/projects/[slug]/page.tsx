import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  Wrench,
  Sparkles,
  FlaskConical,
  UserCheck,
} from "lucide-react";
import { GitHubIcon } from "@/components/Icons";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PROJECTS, PROFILE } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#09090d] text-[#f4f4f7]">
      <Navbar />

      <main className="flex-1 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-10">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-pink-300 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Projects</span>
          </Link>

          {/* Header Banner */}
          <header
            className={`rounded-3xl border border-white/10 bg-gradient-to-br ${project.gradient} p-7 sm:p-10 space-y-6`}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-pink-400/35 bg-black/45 px-3 py-1 text-xs font-mono text-pink-200">
                {project.status}
              </span>
              <span className="rounded-full border border-white/15 bg-black/35 px-3 py-1 text-xs font-mono text-zinc-200">
                {project.category}
              </span>
              <span className="rounded-full border border-white/15 bg-black/35 px-3 py-1 text-xs font-mono text-zinc-300">
                {project.hosting}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
                {project.title}
              </h1>
              <p className="text-base sm:text-lg text-zinc-200">{project.tagline}</p>
            </div>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">{project.summary}</p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-pink-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-pink-300 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open Live Deployment</span>
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-black/40 px-5 py-2.5 text-sm font-semibold text-white hover:border-pink-400/50 transition-colors"
                >
                  <GitHubIcon className="w-4 h-4 text-pink-300" />
                  <span>View Source Code</span>
                </a>
              )}
            </div>
          </header>

          {/* Tech Stack */}
          <section className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-pink-400">
              Technologies Used
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-xl border border-white/10 bg-[#111118] px-3.5 py-2 text-xs font-mono text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Case Study Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="rounded-2xl border border-white/10 bg-[#111118] p-6 space-y-3">
              <h2 className="text-base font-semibold text-white">Problem Addressed</h2>
              <p className="text-sm text-zinc-300 leading-relaxed">{project.problem}</p>
            </section>

            <section className="rounded-2xl border border-white/10 bg-[#111118] p-6 space-y-3">
              <div className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-pink-400" />
                <h2 className="text-base font-semibold text-white">My Contribution</h2>
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed">{project.myContribution}</p>
            </section>
          </div>

          {/* Features & What I Learned */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="rounded-2xl border border-white/10 bg-[#111118] p-6 space-y-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-pink-400" />
                <h2 className="text-base font-semibold text-white">Key Features Implemented</h2>
              </div>
              <ul className="space-y-2.5 text-sm text-zinc-300">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-400 mt-2 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-white/10 bg-[#111118] p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-pink-400" />
                <h2 className="text-base font-semibold text-white">What I Learned</h2>
              </div>
              <ul className="space-y-2.5 text-sm text-zinc-300">
                {project.whatILearned.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-400 mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Engineering Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <section className="rounded-2xl border border-white/10 bg-[#111118] p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-pink-300">
                <Wrench className="w-4 h-4" />
                <h2 className="text-sm font-semibold text-white">Challenges &amp; Fixes</h2>
              </div>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                {project.challengesAndFixes}
              </p>
            </section>

            <section className="rounded-2xl border border-white/10 bg-[#111118] p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-pink-300">
                <Sparkles className="w-4 h-4" />
                <h2 className="text-sm font-semibold text-white">AI-Assisted Workflow</h2>
              </div>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                {project.aiWorkflow}
              </p>
            </section>

            <section className="rounded-2xl border border-white/10 bg-[#111118] p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-pink-300">
                <FlaskConical className="w-4 h-4" />
                <h2 className="text-sm font-semibold text-white">Testing &amp; Deployment</h2>
              </div>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                {project.testingAndDeployment}
              </p>
            </section>
          </div>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400">
            <span>Case Study by {PROFILE.name}</span>
            <Link href="/#contact" className="text-pink-300 hover:text-pink-200 font-medium">
              Discuss this project →
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
