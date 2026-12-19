
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FileText,
  ScanText,
  BrainCircuit,
  Network,
  GitBranch,
  Database,
  ChevronRight,
  Layers3,
  RotateCcw,
  Sparkles,
} from "lucide-react";

const stages = [
  {
    number: "01",
    title: "Document input",
    subtitle: "PDF ingestion",
    description:
      "A source document enters the pipeline. Its content becomes the raw material for knowledge extraction.",
    icon: FileText,
    color: "#B97885",
  },
  {
    number: "02",
    title: "Text extraction",
    subtitle: "Content processing",
    description:
      "Text is extracted from the document and prepared for AI-based analysis.",
    icon: ScanText,
    color: "#D6A47A",
  },
  {
    number: "03",
    title: "Entity recognition",
    subtitle: "AI understanding",
    description:
      "The language model identifies meaningful entities such as people, places, concepts and organizations.",
    icon: BrainCircuit,
    color: "#A9B9D0",
  },
  {
    number: "04",
    title: "Relationship mapping",
    subtitle: "Connection discovery",
    description:
      "The system identifies how extracted entities relate to one another.",
    icon: GitBranch,
    color: "#C49AA5",
  },
  {
    number: "05",
    title: "Knowledge graph",
    subtitle: "Structured knowledge",
    description:
      "Entities and relationships are organized into a connected graph that can be explored visually.",
    icon: Network,
    color: "#9FBBAA",
  },
];

const graphNodes = [
  { id: "person", label: "Person", x: 50, y: 18 },
  { id: "org", label: "Organization", x: 82, y: 38 },
  { id: "concept", label: "Concept", x: 20, y: 43 },
  { id: "place", label: "Location", x: 48, y: 68 },
  { id: "event", label: "Event", x: 78, y: 80 },
];

export default function KnowledgeGraphExperience() {
  const [activeStage, setActiveStage] = useState(0);
  const [exploded, setExploded] = useState(true);
  const [showConnections, setShowConnections] = useState(true);

  const current = stages[activeStage];

  return (
    <section className="border-y border-[#EDE3C8]/10 bg-[#142235] px-5 py-20 md:px-12 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mb-4 flex items-center gap-3 text-xs tracking-[0.3em] text-[#B97885]">
              <Sparkles size={15} />
              INTERACTIVE SYSTEM PREVIEW
            </div>

            <h2 className="text-3xl font-semibold md:text-5xl">
              Inside the architecture<span className="text-[#B97885]">.</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#EDE3C8]/55 md:text-base">
              Explore how unstructured documents can become connected,
              structured knowledge.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setExploded(!exploded)}
              className="inline-flex items-center gap-2 rounded-full border border-[#B97885]/40 px-4 py-3 text-xs text-[#EDE3C8] transition hover:bg-[#5C1F2E]/50"
            >
              <Layers3 size={15} />
              {exploded ? "Assemble layers" : "Explode layers"}
            </button>

            <button
              onClick={() => {
                setActiveStage(0);
                setExploded(true);
                setShowConnections(true);
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[#EDE3C8]/15 px-4 py-3 text-xs text-[#EDE3C8]/70 transition hover:border-[#B97885]"
            >
              <RotateCcw size={14} />
              Reset view
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-[2rem] border border-[#EDE3C8]/10 bg-[#101C2C]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EDE3C8]/10 px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#B97885]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#D6A47A]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#9FBBAA]" />
              </div>
              <span className="text-xs tracking-[0.18em] text-[#EDE3C8]/55">
                KNOWLEDGE GRAPH / SYSTEM MAP
              </span>
            </div>

            <span className="rounded-full border border-[#9FBBAA]/30 px-3 py-1.5 text-[10px] tracking-widest text-[#9FBBAA]">
              INTERACTIVE PREVIEW
            </span>
          </div>

          <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
            {/* EXPLODED SYSTEM */}
            <div className="relative min-h-[560px] overflow-hidden border-b border-[#EDE3C8]/10 p-5 md:p-9 lg:border-b-0 lg:border-r">
              <div className="pointer-events-none absolute inset-0 opacity-30">
                <div
                  className="h-full w-full"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(237,227,200,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(237,227,200,0.045) 1px, transparent 1px)",
                    backgroundSize: "35px 35px",
                  }}
                />
              </div>

              <div className="relative z-10 mb-7 flex items-center justify-between">
                <p className="text-[10px] tracking-[0.25em] text-[#EDE3C8]/45">
                  {exploded ? "EXPLODED VIEW" : "ASSEMBLED VIEW"}
                </p>
                <span className="text-[10px] text-[#B97885]">
                  05 SYSTEM LAYERS
                </span>
              </div>

              <div className="relative z-10 mx-auto flex max-w-md flex-col items-center gap-2">
                {stages.map((stage, index) => {
                  const Icon = stage.icon;
                  const selected = activeStage === index;

                  return (
                    <motion.button
                      key={stage.number}
                      onClick={() => setActiveStage(index)}
                      animate={{
                        y: exploded ? index * 2 : 0,
                        scale: selected ? 1.035 : 1,
                        opacity: activeStage > index ? 0.8 : 1,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 180,
                        damping: 20,
                      }}
                      className={`group relative flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-colors md:p-5 ${
                        selected
                          ? "border-[#B97885]/70 bg-[#5C1F2E]/35 shadow-[0_0_35px_rgba(185,120,133,0.09)]"
                          : "border-[#EDE3C8]/10 bg-[#1B2A3D]/85 hover:border-[#B97885]/40"
                      }`}
                    >
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                        style={{
                          backgroundColor: `${stage.color}18`,
                          color: stage.color,
                        }}
                      >
                        <Icon size={21} strokeWidth={1.6} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="mb-1 flex items-center gap-2">
                          <span className="text-[10px] tracking-widest text-[#B97885]">
                            LAYER {stage.number}
                          </span>
                          {selected && (
                            <span className="rounded-full bg-[#B97885]/15 px-2 py-0.5 text-[9px] text-[#EDE3C8]">
                              SELECTED
                            </span>
                          )}
                        </div>

                        <p className="text-sm font-medium text-[#EDE3C8] md:text-base">
                          {stage.title}
                        </p>
                        <p className="mt-1 text-xs text-[#EDE3C8]/40">
                          {stage.subtitle}
                        </p>
                      </div>

                      <ChevronRight
                        size={17}
                        className={`shrink-0 transition ${
                          selected
                            ? "translate-x-1 text-[#B97885]"
                            : "text-[#EDE3C8]/25"
                        }`}
                      />

                      {index < stages.length - 1 && (
                        <span className="pointer-events-none absolute -bottom-3 left-1/2 z-20 h-4 w-px bg-[#B97885]/50" />
                      )}
                    </motion.button>
                  );
                })}
              </div>

              <div className="relative z-10 mt-8 flex items-center justify-center gap-2 text-[10px] tracking-[0.2em] text-[#EDE3C8]/35">
                <Database size={13} />
                DOCUMENT TO CONNECTED KNOWLEDGE
              </div>
            </div>

            {/* STAGE DETAILS + GRAPH */}
            <div className="flex flex-col p-6 md:p-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-[10px] tracking-[0.25em] text-[#B97885]">
                      STAGE {current.number} / 05
                    </span>
                    <current.icon
                      size={22}
                      style={{ color: current.color }}
                    />
                  </div>

                  <h3 className="text-2xl font-semibold text-[#EDE3C8]">
                    {current.title}
                  </h3>

                  <p className="mt-3 min-h-[72px] text-sm leading-7 text-[#EDE3C8]/55">
                    {current.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-7 rounded-2xl border border-[#EDE3C8]/10 bg-[#172538] p-4">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-[10px] tracking-[0.2em] text-[#EDE3C8]/45">
                    {activeStage === 0
                      ? "SOURCE DOCUMENT"
                      : activeStage === 4
                        ? "GRAPH STRUCTURE"
                        : "PROCESSING OUTPUT"}
                  </span>

                  <span className="text-[10px] text-[#9FBBAA]">
                    PREVIEW DATA
                  </span>
                </div>

                {activeStage === 0 ? (
                  <div className="flex items-center gap-4 rounded-xl border border-[#B97885]/20 bg-[#5C1F2E]/15 p-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#B97885]/15 text-[#B97885]">
                      <FileText size={25} />
                    </div>
                    <div>
                      <p className="text-sm text-[#EDE3C8]">
                        research_document.pdf
                      </p>
                      <p className="mt-1 text-xs text-[#EDE3C8]/40">
                        Example input document
                      </p>
                    </div>
                  </div>
                ) : activeStage === 4 ? (
                  <div className="relative h-52 overflow-hidden rounded-xl bg-[#101C2C]">
                    <svg
                      viewBox="0 0 100 100"
                      className="absolute inset-0 h-full w-full"
                      preserveAspectRatio="none"
                    >
                      {showConnections &&
                        [
                          [50, 18, 82, 38],
                          [50, 18, 20, 43],
                          [50, 18, 48, 68],
                          [20, 43, 48, 68],
                          [48, 68, 78, 80],
                          [82, 38, 78, 80],
                        ].map((line, index) => (
                          <motion.line
                            key={index}
                            x1={`${line[0]}%`}
                            y1={`${line[1]}%`}
                            x2={`${line[2]}%`}
                            y2={`${line[3]}%`}
                            stroke="#B97885"
                            strokeWidth="0.7"
                            strokeDasharray="2 2"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.7 }}
                          />
                        ))}
                    </svg>

                    {graphNodes.map((node) => (
                      <motion.div
                        key={node.id}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1"
                        style={{
                          left: `${node.x}%`,
                          top: `${node.y}%`,
                        }}
                      >
                        <div className="h-3 w-3 rounded-full border border-[#EDE3C8] bg-[#B97885] shadow-[0_0_15px_rgba(185,120,133,0.7)]" />
                        <span className="whitespace-nowrap rounded bg-[#1B2A3D] px-2 py-1 text-[9px] text-[#EDE3C8]/75">
                          {node.label}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {(activeStage === 1
                      ? ["Extracted text", "Cleaned content", "Structured segments"]
                      : activeStage === 2
                        ? ["Person: identified entity", "Organization: identified entity", "Location: identified entity"]
                        : ["Person → works at → Organization", "Organization → located in → Location", "Person → associated with → Concept"]
                    ).map((item, index) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.08 }}
                        className="flex items-center gap-3 rounded-lg border border-[#EDE3C8]/10 bg-[#101C2C] px-3 py-3"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#B97885]" />
                        <span className="text-xs text-[#EDE3C8]/70">
                          {item}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-auto pt-7">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[10px] tracking-widest text-[#EDE3C8]/40">
                    EXPLORE PIPELINE
                  </span>
                  <button
                    onClick={() => setShowConnections(!showConnections)}
                    className="text-[10px] text-[#B97885] transition hover:text-[#EDE3C8]"
                  >
                    {showConnections
                      ? "Hide graph links"
                      : "Show graph links"}
                  </button>
                </div>

                <div className="flex gap-2">
                  {stages.map((stage, index) => (
                    <button
                      key={stage.number}
                      onClick={() => setActiveStage(index)}
                      aria-label={`View ${stage.title}`}
                      className={`h-1.5 flex-1 rounded-full transition ${
                        index <= activeStage
                          ? "bg-[#B97885]"
                          : "bg-[#EDE3C8]/15"
                      }`}
                    />
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-[#EDE3C8]/40">
                    {activeStage + 1} of 5 stages
                  </span>

                  <button
                    onClick={() =>
                      setActiveStage((activeStage + 1) % stages.length)
                    }
                    className="inline-flex items-center gap-2 rounded-full bg-[#5C1F2E] px-5 py-2.5 text-xs text-[#EDE3C8] transition hover:bg-[#B97885] hover:text-[#101C2C]"
                  >
                    Next stage
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-4 text-center text-[10px] tracking-wide text-[#EDE3C8]/30">
          Conceptual visualization using illustrative sample data. Actual
          processing depends on the project's implementation.
        </p>
      </div>
    </section>
  );
}
