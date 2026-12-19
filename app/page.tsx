
"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import Navbar from "@/src/components/layout/Navbar";
import Hero from "@/src/components/home/Hero";
import PortfolioIntro from "@/src/components/home/PortfolioIntro";
import AboutIntro from "@/src/components/home/AboutIntro";

import {
  ArrowUpRight,
  BrainCircuit,
  Scale,
  Wallet,
  LayoutDashboard,
  TrendingUp,
  Network,
} from "lucide-react";

const projects = [
  {
    number: "01",
    slug: "knowledge-graph-ai",
    name: "Knowledge Graph AI",
    category: "AI / KNOWLEDGE EXTRACTION",
    description:
      "An AI-powered system designed to extract meaningful information from documents and represent relationships through knowledge graphs.",
    icon: BrainCircuit,
    tags: ["Python", "AI", "Knowledge Graphs", "Ollama"],
  },
  {
    number: "02",
    slug: "legal-ai",
    name: "LegalAI",
    category: "AI / LEGAL TECHNOLOGY",
    description:
      "An AI-powered legal assistance platform connecting people with legal information and lawyer discovery features.",
    icon: Scale,
    tags: ["Next.js", "Gemini", "Supabase", "AI"],
  },
  {
    number: "03",
    slug: "wealthwise-ai",
    name: "WealthWise AI",
    category: "AI / FINANCIAL TECHNOLOGY",
    description:
      "A personal finance concept designed to help users understand savings, investment allocation and potential future returns.",
    icon: Wallet,
    tags: ["AI", "Finance", "Analytics"],
  },
  {
    number: "04",
    slug: "social-media-dashboard",
    name: "Social Media Dashboard",
    category: "DATA / SOCIAL ANALYTICS",
    description:
      "A dashboard concept for bringing social media performance metrics, engagement insights and account analytics into one interface.",
    icon: LayoutDashboard,
    tags: ["Dashboard", "Analytics", "Data Visualization"],
  },
  {
    number: "05",
    slug: "intellitradex",
    name: "IntelliTradeX",
    category: "TRADING / TECHNOLOGY",
    description:
      "A trading-focused project exploring intelligent interfaces and data-driven financial insights.",
    icon: TrendingUp,
    tags: ["Trading", "Technology", "Analytics"],
  },
  {
    number: "06",
    slug: "iiot-synchronization-system",
    name: "IIoT Synchronization System",
    category: "INDUSTRIAL / INTERNET OF THINGS",
    description:
      "An industrial IoT synchronization system focused on connecting devices and coordinating data exchange across industrial environments.",
    icon: Network,
    tags: ["IIoT", "IoT", "Synchronization", "Automation"],
  },
];

// Starting positions for each scattered project card
const scatterPositions = [
  { x: -650, y: -250, rotate: -22 },
  { x: 0, y: -650, rotate: 18 },
  { x: 650, y: -250, rotate: 24 },
  { x: -650, y: 350, rotate: 20 },
  { x: 0, y: 650, rotate: -18 },
  { x: 650, y: 350, rotate: -24 },
];

// Controls the order in which cards assemble and scatter
const containerVariants: Variants = {
  hidden: {
    transition: {
      staggerChildren: 0.07,
      staggerDirection: -1,
    },
  },
  visible: {
    transition: {
      delayChildren: 0.15,
      staggerChildren: 0.16,
    },
  },
};

// Individual card animation
const cardVariants: Variants = {
  hidden: (index: number) => ({
    opacity: 0,
    x: scatterPositions[index].x,
    y: scatterPositions[index].y,
    rotate: scatterPositions[index].rotate,
    scale: 0.75,
    transition: {
      type: "spring",
      stiffness: 45,
      damping: 24,
      mass: 1.2,
    },
  }),

  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    rotate: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 55,
      damping: 19,
      mass: 1.1,
    },
  },
};

export default function Home() {
  const projectsRef = useRef<HTMLElement | null>(null);

  const isInView = useInView(projectsRef, {
    amount: 0.12,
    margin: "-5% 0px -5% 0px",
  });

  const shouldReduceMotion = useReducedMotion();

  const animationState =
    shouldReduceMotion || isInView ? "visible" : "hidden";

  return (
    <main className="min-h-screen overflow-hidden bg-[#1B2A3D] text-[#EDE3C8]">
      <Navbar />

      {/* PORTFOLIO INTRO */}
      <PortfolioIntro />

      {/* PERSONAL INTRODUCTION */}
      <AboutIntro />

      {/* MAIN HERO */}
      <Hero />

      {/* PROJECTS SECTION */}
      <section
        ref={projectsRef}
        id="projects"
        className="relative overflow-hidden border-y border-[#EDE3C8]/10 bg-[#172538] px-6 py-28 md:px-12"
      >
        {/* Decorative burgundy glow */}
        <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#5C1F2E]/35 blur-[130px]" />

        <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-[#5C1F2E]/20 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">

          {/* PROJECTS HEADING */}
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-5 text-xs tracking-[0.3em] text-[#EDE3C8]/60">
                02 / SELECTED WORK
              </p>

              <h2 className="text-5xl tracking-tight text-[#EDE3C8] md:text-7xl">
                Things I&apos;ve{" "}
                <span className="text-[#B97885]">built.</span>
              </h2>
            </div>

            <p className="max-w-xs text-sm leading-7 text-[#EDE3C8]/65">
              A collection of ideas, experiments and technology-driven
              projects across different domains.
            </p>
          </div>

          {/* SCATTER AND ASSEMBLE ANIMATION */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={animationState}
            className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {projects.map((project, index) => {
              const Icon = project.icon;

              return (
                <Link
                  href={`/projects/${project.slug}`}
                  key={project.number}
                  className="block h-full cursor-pointer rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B97885]"
                  aria-label={`View ${project.name} project details`}
                >
                  <motion.article
                    custom={index}
                    variants={cardVariants}
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : {
                            y: -8,
                            transition: {
                              duration: 0.3,
                            },
                          }
                    }
                    className="group relative flex min-h-[350px] h-full flex-col overflow-hidden rounded-3xl border border-[#EDE3C8]/10 bg-[#1B2A3D] p-7 transition-colors duration-300 hover:border-[#B97885]/60 hover:shadow-[0_20px_65px_rgba(92,31,46,0.25)]"
                  >
                    {/* CARD TOP */}
                    <div className="flex items-start justify-between">
                      <span className="text-sm tracking-widest text-[#EDE3C8]/50">
                        / {project.number}
                      </span>

                      <div className="rounded-2xl border border-[#5C1F2E]/70 bg-[#5C1F2E] p-3 text-[#EDE3C8] transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-[#EDE3C8] group-hover:text-[#1B2A3D]">
                        <Icon size={25} strokeWidth={1.5} />
                      </div>
                    </div>

                    {/* PROJECT DETAILS */}
                    <div className="mt-12 flex-1">
                      <p className="text-[10px] tracking-[0.2em] text-[#B97885]">
                        {project.category}
                      </p>

                      <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#EDE3C8] transition-colors group-hover:text-[#B97885]">
                        {project.name}
                      </h3>

                      <p className="mt-4 text-sm leading-7 text-[#EDE3C8]/65">
                        {project.description}
                      </p>
                    </div>

                    {/* TECHNOLOGY TAGS */}
                    <div className="mt-7 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#EDE3C8]/10 bg-[#EDE3C8]/5 px-3 py-1.5 text-[10px] text-[#EDE3C8]/70 transition-colors group-hover:border-[#5C1F2E]/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* BOTTOM DECORATION */}
                    <div className="mt-7 h-px w-full bg-[#EDE3C8]/10 transition-colors duration-500 group-hover:bg-[#B97885]" />
                  </motion.article>
                </Link>
              );
            })}
          </motion.div>

          <p className="mt-10 text-center text-xs tracking-widest text-[#EDE3C8]/45">
            SIX PROJECTS · ONE CONTINUOUS LEARNING JOURNEY
          </p>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="relative mx-auto max-w-7xl overflow-hidden px-6 py-32 text-center md:px-12"
      >
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#5C1F2E]/25 blur-[130px]" />

        <div className="relative">
          <p className="mb-5 text-xs tracking-[0.3em] text-[#EDE3C8]/55">
            03 / GET IN TOUCH
          </p>

          <h2 className="text-5xl tracking-tight text-[#EDE3C8] md:text-8xl">
            HAVE AN IDEA?
            <br />
            <span className="text-[#B97885]">LET&apos;S BUILD.</span>
          </h2>

          <p className="mx-auto mt-8 max-w-lg leading-7 text-[#EDE3C8]/65">
            Interested in technology, collaboration or building something
            meaningful? Let&apos;s connect.
          </p>

          <a
            href="mailto:laxmirupalirasumalla@gmail.com"
            className="mt-10 inline-flex items-center gap-3 rounded-full border border-[#5C1F2E] bg-[#5C1F2E] px-8 py-4 font-semibold text-[#EDE3C8] transition-all duration-300 hover:scale-105 hover:border-[#EDE3C8] hover:bg-[#EDE3C8] hover:text-[#1B2A3D]"
          >
            Get in touch
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#EDE3C8]/10 bg-[#172538] px-6 py-8 text-center text-xs tracking-widest text-[#EDE3C8]/55">
        DESIGNED & BUILT WITH CURIOSITY © 2026
      </footer>
    </main>
  );
}
