import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Layers3,
  Workflow,
  Lightbulb,
  Target,
} from "lucide-react";

import { projects } from "@/src/data/projects";
import ProjectExperiences from "@/src/components/projects/ProjectExperiences";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailPage({
  params,
}: PageProps) {
  const { slug } = await params;

  // Keep the rest of your existing page code unchanged.

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#1B2A3D] text-[#EDE3C8]">
      {/* TOP NAVIGATION */}
      <nav className="border-b border-[#EDE3C8]/10 px-6 py-6 md:px-16">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            href="/#projects"
            className="flex items-center gap-2 text-sm text-[#EDE3C8]/70 transition-colors hover:text-[#B97885]"
          >
            <ArrowLeft size={17} />
            Back to projects
          </Link>

          <span className="text-xs tracking-[0.25em] text-[#B97885]">
            RUPALI / PORTFOLIO
          </span>
        </div>
      </nav>

      {/* PROJECT HERO */}
      <section className="relative overflow-hidden px-6 py-24 md:px-16 md:py-32">
        <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#5C1F2E]/30 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-6 text-xs tracking-[0.3em] text-[#B97885]">
            PROJECT / {project.number}
          </p>

          <div className="mb-8 flex flex-wrap items-center gap-4">
            <span className="rounded-full border border-[#B97885]/40 bg-[#5C1F2E]/30 px-4 py-2 text-xs tracking-widest text-[#EDE3C8]">
              {project.category}
            </span>

            <span className="rounded-full border border-[#EDE3C8]/15 px-4 py-2 text-xs text-[#EDE3C8]/65">
              {project.status}
            </span>
          </div>

          <h1 className="max-w-5xl text-5xl font-semibold tracking-tight md:text-8xl">
            {project.name}
            <span className="text-[#B97885]">.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-[#EDE3C8]/65 md:text-lg">
            {project.description}
          </p>

          {/* PROJECT LINKS */}
          {(project.github || project.liveDemo) && (
            <div className="mt-10 flex flex-wrap gap-4">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full bg-[#5C1F2E] px-7 py-4 text-sm transition-all hover:bg-[#EDE3C8] hover:text-[#1B2A3D]"
                >
                  <ArrowUpRight size={18} />
                  GitHub
                  <ArrowUpRight size={16} />
                </a>
              )}

              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full border border-[#EDE3C8]/20 px-7 py-4 text-sm transition-all hover:border-[#B97885] hover:text-[#B97885]"
                >
                  Live Demo
                  <ExternalLink size={16} />
                </a>
              )}
            </div>
          )}
        </div>
      </section>

      {/* UNIQUE PROJECT EXPERIENCE */}
     <ProjectExperiences slug={project.slug} />

      {/* PROJECT OVERVIEW */}
      <section className="border-y border-[#EDE3C8]/10 bg-[#172538] px-6 py-20 md:px-16">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="text-xs tracking-[0.3em] text-[#B97885]">
              01 / OVERVIEW
            </p>

            <h2 className="mt-5 text-3xl font-semibold md:text-4xl">
              About the project
            </h2>
          </div>

          <p className="text-base leading-9 text-[#EDE3C8]/70">
            {project.overview}
          </p>
        </div>
      </section>

      {/* PROBLEM AND SOLUTION */}
      <section className="px-6 py-24 md:px-16">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-[#EDE3C8]/10 bg-[#172538] p-8 md:p-10">
            <Target
              size={30}
              className="text-[#B97885]"
              strokeWidth={1.5}
            />

            <p className="mt-8 text-xs tracking-[0.25em] text-[#B97885]">
              THE CHALLENGE
            </p>

            <h2 className="mt-4 text-3xl font-semibold">
              Problem statement
            </h2>

            <p className="mt-6 leading-8 text-[#EDE3C8]/65">
              {project.problem}
            </p>
          </div>

          <div className="rounded-3xl border border-[#EDE3C8]/10 bg-[#172538] p-8 md:p-10">
            <Lightbulb
              size={30}
              className="text-[#B97885]"
              strokeWidth={1.5}
            />

            <p className="mt-8 text-xs tracking-[0.25em] text-[#B97885]">
              THE APPROACH
            </p>

            <h2 className="mt-4 text-3xl font-semibold">
              Proposed solution
            </h2>

            <p className="mt-6 leading-8 text-[#EDE3C8]/65">
              {project.solution}
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      {project.features.length > 0 && (
        <section className="border-y border-[#EDE3C8]/10 bg-[#172538] px-6 py-24 md:px-16">
          <div className="mx-auto max-w-7xl">
            <p className="text-xs tracking-[0.3em] text-[#B97885]">
              02 / CAPABILITIES
            </p>

            <h2 className="mt-5 text-4xl font-semibold">
              Key features
            </h2>

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {project.features.map((feature, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-[#EDE3C8]/10 bg-[#1B2A3D] p-6"
                >
                  <span className="text-sm text-[#B97885]">
                    0{index + 1}
                  </span>

                  <p className="mt-5 leading-7 text-[#EDE3C8]/80">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* WORKFLOW */}
      {project.workflow.length > 0 && (
        <section className="px-6 py-24 md:px-16">
          <div className="mx-auto max-w-7xl">
            <Workflow
              size={30}
              className="text-[#B97885]"
            />

            <p className="mt-6 text-xs tracking-[0.3em] text-[#B97885]">
              PROJECT EXECUTION
            </p>

            <h2 className="mt-5 text-4xl font-semibold">
              How it works
            </h2>

            <div className="mt-12 space-y-5">
              {project.workflow.map((step, index) => (
                <div
                  key={index}
                  className="flex items-start gap-6 rounded-2xl border border-[#EDE3C8]/10 bg-[#172538] p-6"
                >
                  <span className="text-xl font-semibold text-[#B97885]">
                    0{index + 1}
                  </span>

                  <p className="leading-8 text-[#EDE3C8]/75">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TECHNOLOGY STACK */}
      <section className="border-y border-[#EDE3C8]/10 bg-[#172538] px-6 py-24 md:px-16">
        <div className="mx-auto max-w-7xl">
          <Layers3
            size={30}
            className="text-[#B97885]"
          />

          <p className="mt-6 text-xs tracking-[0.3em] text-[#B97885]">
            TECHNOLOGIES
          </p>

          <h2 className="mt-5 text-4xl font-semibold">
            Tech stack
          </h2>

          <div className="mt-10 flex flex-wrap gap-3">
            {project.techStack.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-[#B97885]/30 bg-[#5C1F2E]/20 px-6 py-3 text-sm text-[#EDE3C8]/85"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM NAVIGATION */}
      <footer className="px-6 py-12 text-center md:px-16">
        <p className="text-xs tracking-[0.3em] text-[#EDE3C8]/50">
          END OF PROJECT / {project.number}
        </p>

        <Link
          href="/#projects"
          className="mt-7 inline-flex items-center gap-3 rounded-full border border-[#B97885]/40 px-7 py-4 text-sm transition-all hover:bg-[#5C1F2E]"
        >
          <ArrowLeft size={17} />
          Explore more projects
        </Link>
      </footer>
    </main>
  );
}
