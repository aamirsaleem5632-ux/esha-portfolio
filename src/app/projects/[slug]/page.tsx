import type { Metadata } from "next";
import Image from "next/image";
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
    <div className="min-h-screen flex flex-col bg-[#faf6ee] text-[#1a281e]">
      <Navbar />

      <main className="flex-1 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-10">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-[#4a5840] hover:text-[#1a281e] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Projects</span>
          </Link>

          {/* Header Banner */}
          <header className="rounded-3xl border border-[#c5a56a]/45 bg-[#f2ece1] p-7 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-[#c5a56a]/60 bg-[#faf6ee] px-3 py-1 text-xs font-mono text-[#35412d]">
                {project.status}
              </span>
              <span className="rounded-full border border-[#c5a56a]/40 bg-[#dde4d7]/70 px-3 py-1 text-xs font-mono text-[#1a281e]">
                {project.hosting}
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-[#1a281e]">
                {project.title}
              </h1>
              <p className="text-base sm:text-lg text-[#4a5840] font-medium">{project.tagline}</p>
            </div>

            {project.image && (
              <div className="overflow-hidden rounded-2xl border border-[#c5a56a]/40 bg-[#faf6ee] aspect-[16/10]">
                <Image
                  src={project.image}
                  alt={`${project.title} live website screenshot`}
                  width={1280}
                  height={800}
                  priority
                  className="h-full w-full object-cover object-top"
                />
              </div>
            )}

            <p className="text-sm sm:text-base text-[#3f5043] leading-relaxed">{project.summary}</p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#4a5840] px-6 py-2.5 text-sm font-medium text-[#faf6ee] hover:bg-[#35412d] transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-[#dfd0ae]" />
                  <span>Open Live Deployment</span>
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#c5a56a]/60 bg-[#faf6ee] px-6 py-2.5 text-sm font-medium text-[#1a281e] hover:border-[#4a5840] transition-colors"
                >
                  <GitHubIcon className="w-4 h-4 text-[#4a5840]" />
                  <span>View Source Code</span>
                </a>
              )}
            </div>
          </header>

          {/* Tech Stack */}
          <section className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#4a5840]">
              Technologies Used
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#c5a56a]/40 bg-[#f2ece1] px-3.5 py-1.5 text-xs font-mono text-[#1a281e]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Case Study Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="rounded-2xl border border-[#c5a56a]/35 bg-[#f2ece1]/60 p-6 space-y-3">
              <h2 className="font-editorial text-2xl font-semibold text-[#1a281e]">
                Problem Addressed
              </h2>
              <p className="text-sm text-[#3f5043] leading-relaxed">{project.problem}</p>
            </section>

            <section className="rounded-2xl border border-[#c5a56a]/35 bg-[#f2ece1]/60 p-6 space-y-3">
              <div className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-[#4a5840]" />
                <h2 className="font-editorial text-2xl font-semibold text-[#1a281e]">
                  My Contribution
                </h2>
              </div>
              <p className="text-sm text-[#3f5043] leading-relaxed">{project.myContribution}</p>
            </section>
          </div>

          {/* Features & What I Learned */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="rounded-2xl border border-[#c5a56a]/35 bg-[#faf6ee] p-6 space-y-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#4a5840]" />
                <h2 className="font-editorial text-2xl font-semibold text-[#1a281e]">
                  Key Features
                </h2>
              </div>
              <ul className="space-y-2.5 text-sm text-[#3f5043]">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c5a56a] mt-2 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-[#c5a56a]/35 bg-[#faf6ee] p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#4a5840]" />
                <h2 className="font-editorial text-2xl font-semibold text-[#1a281e]">
                  What I Learned
                </h2>
              </div>
              <ul className="space-y-2.5 text-sm text-[#3f5043]">
                {project.whatILearned.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c5a56a] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Engineering Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <section className="rounded-2xl border border-[#c5a56a]/35 bg-[#dde4d7]/40 p-5 space-y-2">
              <div className="flex items-center gap-2 text-[#35412d]">
                <Wrench className="w-4 h-4" />
                <h2 className="text-sm font-semibold">Challenges &amp; Fixes</h2>
              </div>
              <p className="text-xs sm:text-sm text-[#3f5043] leading-relaxed">
                {project.challengesAndFixes}
              </p>
            </section>

            <section className="rounded-2xl border border-[#c5a56a]/35 bg-[#dde4d7]/40 p-5 space-y-2">
              <div className="flex items-center gap-2 text-[#35412d]">
                <Sparkles className="w-4 h-4" />
                <h2 className="text-sm font-semibold">AI-Assisted Workflow</h2>
              </div>
              <p className="text-xs sm:text-sm text-[#3f5043] leading-relaxed">
                {project.aiWorkflow}
              </p>
            </section>

            <section className="rounded-2xl border border-[#c5a56a]/35 bg-[#dde4d7]/40 p-5 space-y-2">
              <div className="flex items-center gap-2 text-[#35412d]">
                <FlaskConical className="w-4 h-4" />
                <h2 className="text-sm font-semibold">Testing &amp; Deployment</h2>
              </div>
              <p className="text-xs sm:text-sm text-[#3f5043] leading-relaxed">
                {project.testingAndDeployment}
              </p>
            </section>
          </div>

          <div className="pt-4 border-t border-[#c5a56a]/30 flex items-center justify-between text-xs text-[#3f5043]">
            <span>Case Study by {PROFILE.name}</span>
            <Link href="/#contact" className="text-[#4a5840] hover:text-[#1a281e] font-semibold">
              Get in Touch →
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
