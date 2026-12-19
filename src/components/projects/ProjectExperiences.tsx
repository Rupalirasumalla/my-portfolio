
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Search,
  Network,
  Scale,
  Wallet,
  TrendingUp,
  BarChart3,
  Radio,
  Factory,
  ArrowDown,
  ArrowUpRight,
  ChevronRight,
  LockKeyhole,
  ScanSearch,
  Layers3,
  Activity,
  CircleDollarSign,
  Link2,
  Unplug,
  RefreshCw,
} from "lucide-react";

const ink = "#1B2A3D";
const cream = "#EDE3C8";
const burgundy = "#5C1F2E";
const rose = "#B97885";

// 01. KNOWLEDGE GRAPH AI
// Visual idea: an archaeological excavation of information.

function KnowledgeGraph() {
  const [layer, setLayer] = useState(0);

  const layers = [
    {
      name: "SOURCE DOCUMENT",
      detail: "The original information is buried inside a document.",
      symbol: "PDF",
    },
    {
      name: "TEXT FRAGMENTS",
      detail: "The document is separated into readable information.",
      symbol: "TXT",
    },
    {
      name: "IDENTIFIED ENTITIES",
      detail: "Meaningful names, concepts and places are discovered.",
      symbol: "ENT",
    },
    {
      name: "RELATIONSHIPS",
      detail: "The extracted entities are connected by their meaning.",
      symbol: "REL",
    },
    {
      name: "KNOWLEDGE",
      detail: "Information becomes a connected knowledge structure.",
      symbol: "KG",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#101C2C] px-5 py-24 md:px-12">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs tracking-[0.35em] text-[#B97885]">
          EXPERIMENT 01 / INFORMATION EXCAVATION
        </p>
        <h2 className="mt-5 max-w-4xl text-5xl font-semibold leading-tight md:text-7xl">
          Dig beneath
          <br />
          <span className="font-serif italic text-[#B97885]">
            the document.
          </span>
        </h2>
        <p className="mt-5 max-w-lg text-sm leading-7 text-[#EDE3C8]/55">
          Explore the layers between an unstructured document and connected knowledge.
        </p>

        <div className="relative mt-16 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative flex min-h-[430px] items-center justify-center overflow-hidden rounded-[2rem] border border-[#EDE3C8]/10 bg-[#172538] p-6">
            <div className="absolute inset-0 opacity-20" style={{
              backgroundImage: "radial-gradient(#B97885 1px, transparent 1px)",
              backgroundSize: "24px 24px"
            }} />

            <div className="relative h-[340px] w-full max-w-[460px]" style={{ perspective: "900px" }}>
              {layers.map((item, i) => (
                <motion.button
                  key={item.symbol}
                  onClick={() => setLayer(i)}
                  animate={{
                    y: (i - layer) * 43,
                    z: (i - layer) * -35,
                    rotateX: layer === i ? 0 : 7,
                    scale: layer === i ? 1.04 : 0.94,
                    opacity: Math.abs(i - layer) > 2 ? 0.3 : 1,
                  }}
                  transition={{ type: "spring", stiffness: 100, damping: 18 }}
                  className="absolute left-1/2 flex h-[90px] w-[85%] -translate-x-1/2 items-center gap-5 rounded-xl border p-5 text-left shadow-2xl"
                  style={{
                    top: "36%",
                    transformStyle: "preserve-3d",
                    background: i === layer ? "#5C1F2E" : "#1B2A3D",
                    borderColor: i === layer ? rose : "rgba(237,227,200,.16)",
                  }}
                >
                  <span className="font-mono text-2xl text-[#B97885]">
                    {item.symbol}
                  </span>
                  <span className="text-xs tracking-[0.15em] text-[#EDE3C8]">
                    {item.name}
                  </span>
                  <ArrowUpRight className="ml-auto text-[#B97885]" size={17} />
                </motion.button>
              ))}
            </div>
            <span className="absolute bottom-5 left-6 text-[10px] tracking-widest text-[#EDE3C8]/35">
              SELECT A LAYER TO EXCAVATE
            </span>
          </div>

          <div className="flex flex-col justify-center">
            <span className="text-xs tracking-[0.25em] text-[#B97885]">
              LAYER 0{layer + 1} / 05
            </span>
            <AnimatePresence mode="wait">
              <motion.div
                key={layer}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="mt-5"
              >
                <h3 className="text-3xl font-semibold md:text-4xl">
                  {layers[layer].name}
                </h3>
                <p className="mt-5 max-w-md leading-8 text-[#EDE3C8]/55">
                  {layers[layer].detail}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex flex-wrap gap-2">
              {layers.map((item, i) => (
                <button
                  key={item.symbol}
                  onClick={() => setLayer(i)}
                  className={`rounded-full border px-4 py-2 text-xs transition ${
                    i === layer
                      ? "border-[#B97885] bg-[#5C1F2E] text-[#EDE3C8]"
                      : "border-[#EDE3C8]/15 text-[#EDE3C8]/50 hover:border-[#B97885]"
                  }`}
                >
                  0{i + 1}
                </button>
              ))}
            </div>
            <p className="mt-12 border-l border-[#B97885] pl-4 text-xs leading-6 text-[#EDE3C8]/40">
              A visual interpretation of the document intelligence pipeline.
              The sample layers are illustrative.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// 02. LEGAL AI
// Visual idea: a case file that reveals and rearranges its words.

function LegalExperience() {
  const [opened, setOpened] = useState(false);
  const [selected, setSelected] = useState("GUIDANCE");

  const words = ["UNDERSTAND", "YOUR", "RIGHTS", "FIND", "LEGAL", "HELP"];

  return (
    <section className="overflow-hidden bg-[#EDE3C8] px-5 py-24 text-[#1B2A3D] md:px-12">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs tracking-[0.35em] text-[#5C1F2E]">
          EXPERIMENT 02 / THE CASE FILE
        </p>
        <div className="mt-10 grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-6xl font-black uppercase leading-[0.85] tracking-tight md:text-8xl">
              Justice
              <span className="block font-serif font-normal italic text-[#5C1F2E]">
                begins here.
              </span>
            </h2>
            <p className="mt-8 max-w-md leading-8 text-[#1B2A3D]/65">
              Open the case file. Explore the journey from a legal question
              to information and lawyer discovery.
            </p>
            <button
              onClick={() => setOpened(!opened)}
              className="mt-8 inline-flex items-center gap-3 bg-[#5C1F2E] px-7 py-4 text-sm text-[#EDE3C8] transition hover:bg-[#1B2A3D]"
            >
              <LockKeyhole size={17} />
              {opened ? "Close case file" : "Open case file"}
            </button>
          </div>

          <div className="relative min-h-[440px] [perspective:1200px]">
            <motion.div
              animate={{ rotateY: opened ? -9 : 0, rotateZ: opened ? -2 : 0 }}
              transition={{ type: "spring", stiffness: 75 }}
              className="absolute inset-3 rounded-sm bg-[#5C1F2E] p-5 shadow-2xl md:inset-8 md:p-8"
            >
              <div className="flex h-full flex-col border border-[#EDE3C8]/35 p-5 md:p-7">
                <div className="flex justify-between text-[10px] tracking-[0.3em] text-[#EDE3C8]/60">
                  <span>LEGALAI / FILE 001</span>
                  <span>CONFIDENTIAL</span>
                </div>
                <div className="my-auto">
                  <p className="text-xs tracking-[0.3em] text-[#EDE3C8]/50">
                    CASE NOTES
                  </p>
                  <h3 className="mt-5 font-serif text-5xl italic text-[#EDE3C8] md:text-6xl">
                    Your case.
                    <br /> Your rights.
                  </h3>
                  <div className="mt-8 h-px w-full bg-[#EDE3C8]/30" />
                  <p className="mt-4 text-xs text-[#EDE3C8]/60">
                    AN ACCESSIBLE PATH TO LEGAL INFORMATION
                  </p>
                </div>
                <span className="text-[10px] tracking-[0.25em] text-[#EDE3C8]/40">
                  RUPALI / LEGAL TECHNOLOGY
                </span>
              </div>
            </motion.div>

            <AnimatePresence>
              {opened && (
                <motion.div
                  initial={{ opacity: 0, x: 70, rotate: 8 }}
                  animate={{ opacity: 1, x: 0, rotate: 0 }}
                  exit={{ opacity: 0, x: 70 }}
                  className="absolute -right-1 bottom-0 top-0 flex w-[58%] flex-col justify-center border border-[#1B2A3D]/15 bg-[#F5EBD5] p-5 shadow-xl md:right-0 md:p-8"
                >
                  <span className="text-[10px] tracking-widest text-[#5C1F2E]">
                    SELECT A CASE SECTION
                  </span>
                  {["GUIDANCE", "LAWYER SEARCH", "CASE DETAILS"].map((item) => (
                    <button
                      key={item}
                      onClick={() => setSelected(item)}
                      className={`mt-4 border-b border-[#1B2A3D]/15 py-4 text-left text-xs tracking-widest ${
                        selected === item ? "text-[#5C1F2E]" : "text-[#1B2A3D]/55"
                      }`}
                    >
                      {item}
                      {selected === item && <ArrowUpRight className="float-right" size={15} />}
                    </button>
                  ))}
                  <p className="mt-6 text-xs leading-6 text-[#1B2A3D]/55">
                    {selected === "GUIDANCE"
                      ? "Explore legal information through an AI-assisted interface."
                      : selected === "LAWYER SEARCH"
                        ? "Discover lawyers and explore their professional profiles."
                        : "Organize the details of a legal concern in one place."}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-20 border-t border-[#1B2A3D]/20 pt-8">
          <p className="text-xs tracking-widest text-[#5C1F2E]">
            WORDS THAT MATTER
          </p>
          <div className="mt-6 flex flex-wrap gap-x-4 gap-y-3">
            {words.map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="font-serif text-3xl italic md:text-5xl"
              >
                {word}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// 03. WEALTHWISE AI
// Visual idea: financial choices become an architectural staircase.

function WealthExperience() {
  const [monthly, setMonthly] = useState(10000);
  const [years, setYears] = useState(10);

  const total = monthly * 12 * years;

  return (
    <section className="overflow-hidden bg-[#E8DCC2] px-5 py-24 text-[#1B2A3D] md:px-12">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs tracking-[0.35em] text-[#5C1F2E]">
          EXPERIMENT 03 / THE LONG VIEW
        </p>
        <h2 className="mt-8 max-w-3xl font-serif text-6xl italic leading-[0.95] md:text-8xl">
          Small steps.
          <br />
          <span className="not-italic">Long horizons.</span>
        </h2>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-col justify-center">
            <label className="text-xs tracking-widest text-[#5C1F2E]">
              MONTHLY SAVINGS
            </label>
            <p className="mt-3 text-4xl font-semibold">
              ₹{monthly.toLocaleString("en-IN")}
            </p>
            <input
              type="range"
              min="1000"
              max="50000"
              step="1000"
              value={monthly}
              onChange={(e) => setMonthly(Number(e.target.value))}
              className="mt-6 w-full accent-[#5C1F2E]"
            />

            <label className="mt-10 text-xs tracking-widest text-[#5C1F2E]">
              TIME HORIZON
            </label>
            <p className="mt-3 text-4xl font-semibold">{years} years</p>
            <input
              type="range"
              min="1"
              max="30"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="mt-6 w-full accent-[#5C1F2E]"
            />

            <div className="mt-10 border-l-2 border-[#5C1F2E] pl-5">
              <p className="text-xs tracking-widest text-[#5C1F2E]">
                TOTAL CONTRIBUTION
              </p>
              <p className="mt-2 text-3xl font-semibold">
                ₹{total.toLocaleString("en-IN")}
              </p>
              <p className="mt-2 text-xs text-[#1B2A3D]/50">
                Contributions only, excluding returns. Illustrative calculator.
              </p>
            </div>
          </div>

          <div className="relative flex min-h-[430px] items-end justify-center overflow-hidden border-b border-[#1B2A3D]/20 pb-10">
            <div className="absolute bottom-10 left-0 right-0 h-px bg-[#1B2A3D]/30" />
            <div className="flex items-end gap-1 md:gap-2">
              {Array.from({ length: 9 }).map((_, i) => {
                const height = 45 + i * 31 + (years / 30) * 45;
                return (
                  <motion.div
                    key={i}
                    animate={{ height }}
                    transition={{ type: "spring", stiffness: 70, damping: 16 }}
                    className="relative flex w-7 items-start justify-center bg-[#5C1F2E] md:w-11"
                    style={{ height }}
                  >
                    <span className="absolute -top-6 text-[9px] text-[#5C1F2E]/70">
                      {i + 1}
                    </span>
                  </motion.div>
                );
              })}
            </div>
            <div className="absolute right-0 top-5 max-w-[130px] text-right">
              <TrendingUp className="ml-auto text-[#5C1F2E]" size={25} />
              <p className="mt-2 text-xs leading-5 text-[#1B2A3D]/55">
                Your financial journey, one step at a time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// 04. SOCIAL MEDIA DASHBOARD
// Visual idea: a rearrangeable editorial media wall.

function SocialExperience() {
  const [filter, setFilter] = useState("ALL");
  const [rearranged, setRearranged] = useState(false);

  const posts = [
    { id: "01", platform: "INSTAGRAM", reach: "12.4K", label: "A new visual story", color: "#B97885" },
    { id: "02", platform: "YOUTUBE", reach: "8.2K", label: "Behind the scenes", color: "#D6A47A" },
    { id: "03", platform: "LINKEDIN", reach: "5.7K", label: "Building in public", color: "#9FBBAA" },
    { id: "04", platform: "INSTAGRAM", reach: "18.9K", label: "The big announcement", color: "#A9B9D0" },
  ];

  const visible = posts.filter((post) => filter === "ALL" || post.platform === filter);
  const ordered = rearranged ? [...visible].reverse() : visible;

  return (
    <section className="overflow-hidden bg-[#D9D4C9] px-5 py-24 text-[#1B2A3D] md:px-12">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs tracking-[0.35em] text-[#5C1F2E]">
          EXPERIMENT 04 / SIGNAL & NOISE
        </p>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-5">
          <h2 className="text-6xl font-black uppercase leading-[0.8] tracking-tighter md:text-8xl">
            SOCIAL
            <span className="block font-serif font-normal italic text-[#5C1F2E]">
              signals.
            </span>
          </h2>
          <button
            onClick={() => setRearranged(!rearranged)}
            className="border border-[#1B2A3D]/30 px-5 py-3 text-xs tracking-widest transition hover:bg-[#1B2A3D] hover:text-[#EDE3C8]"
          >
            SHUFFLE THE WALL ↗
          </button>
        </div>

        <div className="mt-12 flex flex-wrap gap-2">
          {["ALL", "INSTAGRAM", "YOUTUBE", "LINKEDIN"].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`px-4 py-2 text-[10px] tracking-widest transition ${
                filter === item
                  ? "bg-[#5C1F2E] text-[#EDE3C8]"
                  : "border border-[#1B2A3D]/20"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {ordered.map((post, i) => (
              <motion.article
                layout
                key={post.id}
                initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: rearranged ? 2 : 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.35 }}
                className="flex min-h-[310px] flex-col justify-between p-6"
                style={{ background: post.color }}
              >
                <div className="flex justify-between text-[10px] tracking-widest">
                  <span>{post.platform}</span>
                  <span>/{post.id}</span>
                </div>
                <div>
                  <p className="font-serif text-3xl italic leading-tight">
                    {post.label}
                  </p>
                  <div className="mt-8 flex items-end justify-between border-t border-[#1B2A3D]/30 pt-4">
                    <div>
                      <p className="text-[9px] tracking-widest">REACH</p>
                      <p className="mt-1 text-2xl font-semibold">{post.reach}</p>
                    </div>
                    <ArrowUpRight size={22} />
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
        <p className="mt-5 text-[10px] text-[#1B2A3D]/45">
          Illustrative sample metrics. Not connected to live social accounts.
        </p>
      </div>
    </section>
  );
}

// 05. INTELLITRADEX
// Visual idea: market typography changes under pressure.

function TradingExperience() {
  const [pressure, setPressure] = useState(50);
  const [direction, setDirection] = useState("UP");

  const scale = 0.8 + pressure / 100 * 0.65;

  return (
    <section className="overflow-hidden bg-[#101010] px-5 py-24 text-[#F1E9DC] md:px-12">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs tracking-[0.35em] text-[#B97885]">
          EXPERIMENT 05 / MARKET PRESSURE
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-5">
          <h2 className="text-5xl font-black uppercase tracking-tighter md:text-8xl">
            MARKET
            <span className="text-[#B97885]">.</span>
          </h2>
          <div className="flex gap-2">
            <button
              onClick={() => setDirection("UP")}
              className={`px-4 py-3 text-xs ${direction === "UP" ? "bg-[#9FBBAA] text-black" : "border border-white/20"}`}
            >
              BULLISH
            </button>
            <button
              onClick={() => setDirection("DOWN")}
              className={`px-4 py-3 text-xs ${direction === "DOWN" ? "bg-[#B97885] text-black" : "border border-white/20"}`}
            >
              BEARISH
            </button>
          </div>
        </div>

        <div className="relative mt-12 flex min-h-[340px] items-center justify-center overflow-hidden border-y border-white/10">
          <div className="absolute inset-0 opacity-30" style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)",
            backgroundSize: "45px 45px"
          }} />
          <motion.div
            animate={{
              scaleX: scale,
              scaleY: direction === "UP" ? scale : 1.5 - pressure / 100 * 0.65,
              skewX: direction === "UP" ? -3 : 3,
            }}
            transition={{ type: "spring", stiffness: 60 }}
            className="relative z-10 origin-center font-black tracking-tighter"
            style={{
              fontSize: "clamp(4rem, 16vw, 13rem)",
              color: direction === "UP" ? "#9FBBAA" : "#B97885",
            }}
          >
            {direction === "UP" ? "RISE" : "FALL"}
          </motion.div>
          <div className="absolute bottom-5 left-5 text-[10px] tracking-widest text-white/40">
            SIMULATED MARKET MOVEMENT
          </div>
          <div className="absolute right-5 top-5 text-xs text-white/50">
            VOLATILITY / {pressure}%
          </div>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-[1fr_1fr]">
          <div>
            <label className="text-xs tracking-widest text-[#B97885]">
              MARKET PRESSURE
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={pressure}
              onChange={(e) => setPressure(Number(e.target.value))}
              className="mt-6 w-full accent-[#B97885]"
            />
            <div className="mt-2 flex justify-between text-[10px] text-white/40">
              <span>LOW</span>
              <span>HIGH</span>
            </div>
          </div>
          <div className="border-l border-white/15 pl-6">
            <p className="text-xs tracking-widest text-white/40">
              VISUAL RESPONSE
            </p>
            <p className="mt-3 text-xl">
              {direction === "UP" ? "Upward momentum" : "Downward pressure"}
            </p>
            <p className="mt-2 text-xs leading-6 text-white/45">
              Change the controls to reshape the market typography.
              This is a visual simulation, not live trading data.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// 06. IIOT
// Visual idea: an industrial machine that can be dismantled.

function IIoTExperience() {
  const [active, setActive] = useState(0);
  const [connected, setConnected] = useState(true);

  const machines = [
    { name: "ROBOTIC ARM", code: "M-01", x: "12%", y: "25%" },
    { name: "CONTROL UNIT", code: "C-02", x: "52%", y: "12%" },
    { name: "SENSOR ARRAY", code: "S-03", x: "75%", y: "52%" },
    { name: "ASSEMBLY LINE", code: "A-04", x: "28%", y: "70%" },
  ];

  return (
    <section className="overflow-hidden bg-[#1B2527] px-5 py-24 text-[#EDE3C8] md:px-12">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs tracking-[0.35em] text-[#B97885]">
          EXPERIMENT 06 / INDUSTRIAL DISSECTION
        </p>
        <h2 className="mt-8 max-w-4xl text-5xl font-black uppercase leading-[0.9] md:text-8xl">
          Everything
          <span className="block font-serif font-normal italic text-[#B97885]">
            connected.
          </span>
        </h2>
        <p className="mt-5 max-w-lg text-sm leading-7 text-[#EDE3C8]/50">
          Select a machine, inspect its role and interrupt the network to
          explore synchronization states.
        </p>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="relative min-h-[440px] overflow-hidden border border-[#EDE3C8]/15 bg-[#253335]">
            <div className="absolute inset-0 opacity-20" style={{
              backgroundImage: "linear-gradient(rgba(237,227,200,.2) 1px, transparent 1px), linear-gradient(90deg, rgba(237,227,200,.2) 1px, transparent 1px)",
              backgroundSize: "32px 32px"
            }} />
            <div className="absolute left-0 top-0 p-5 text-[10px] tracking-widest text-[#EDE3C8]/45">
              FACTORY FLOOR / TOP VIEW
            </div>

            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              {machines.slice(1).map((machine, i) => (
                <motion.line
                  key={machine.code}
                  x1="20%"
                  y1="30%"
                  x2={machine.x}
                  y2={machine.y}
                  stroke={connected ? "#9FBBAA" : "#B97885"}
                  strokeWidth="0.6"
                  strokeDasharray="2 2"
                  animate={{ opacity: connected ? [0.3, 1, 0.3] : 0.2 }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              ))}
            </svg>

            {machines.map((machine, i) => (
              <motion.button
                key={machine.code}
                onClick={() => setActive(i)}
                whileHover={{ scale: 1.08 }}
                className={`absolute flex h-20 w-24 flex-col items-center justify-center border text-center transition md:h-24 md:w-28 ${
                  active === i
                    ? "border-[#B97885] bg-[#5C1F2E] shadow-[0_0_30px_rgba(185,120,133,.2)]"
                    : "border-[#EDE3C8]/20 bg-[#1B2A3D]"
                }`}
                style={{ left: machine.x, top: machine.y }}
              >
                <Factory size={22} className="mb-2 text-[#B97885]" />
                <span className="text-[8px] tracking-widest">{machine.code}</span>
                <span className="mt-1 text-[8px]">{machine.name}</span>
              </motion.button>
            ))}
            <div className="absolute bottom-5 left-5 flex items-center gap-2 text-[10px] tracking-widest">
              <span className={`h-2 w-2 rounded-full ${connected ? "bg-[#9FBBAA]" : "bg-[#B97885]"}`} />
              {connected ? "NETWORK CONNECTED" : "NETWORK INTERRUPTED"}
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <span className="text-xs tracking-widest text-[#B97885]">
              DEVICE / {machines[active].code}
            </span>
            <h3 className="mt-4 text-3xl font-semibold">
              {machines[active].name}
            </h3>
            <p className="mt-5 text-sm leading-7 text-[#EDE3C8]/55">
              Explore this illustrative industrial device and its role in
              a connected synchronization environment.
            </p>
            <div className="mt-8 border-y border-[#EDE3C8]/15 py-5">
              <div className="flex justify-between text-xs">
                <span className="text-[#EDE3C8]/45">CONNECTION</span>
                <span className={connected ? "text-[#9FBBAA]" : "text-[#B97885]"}>
                  {connected ? "ACTIVE" : "INTERRUPTED"}
                </span>
              </div>
              <div className="mt-4 flex justify-between text-xs">
                <span className="text-[#EDE3C8]/45">SYNC STATE</span>
                <span>{connected ? "SYNCHRONIZED" : "WAITING"}</span>
              </div>
            </div>
            <button
              onClick={() => setConnected(!connected)}
              className="mt-8 inline-flex items-center justify-center gap-3 border border-[#B97885]/60 px-6 py-4 text-xs tracking-widest transition hover:bg-[#5C1F2E]"
            >
              {connected ? <Unplug size={16} /> : <RefreshCw size={16} />}
              {connected ? "INTERRUPT CONNECTION" : "RESTORE CONNECTION"}
            </button>
          </div>
        </div>
        <p className="mt-5 text-[10px] text-[#EDE3C8]/35">
          Conceptual factory visualization. Device states are simulated.
        </p>
      </div>
    </section>
  );
}

// ROUTER: each project receives its own experience.

export default function ProjectExperiences({ slug }: { slug: string }) {
  switch (slug) {
    case "knowledge-graph-ai":
      return <KnowledgeGraph />;
    case "legal-ai":
      return <LegalExperience />;
    case "wealthwise-ai":
      return <WealthExperience />;
    case "social-media-dashboard":
      return <SocialExperience />;
    case "intellitradex":
      return <TradingExperience />;
    case "iiot-synchronization-system":
      return <IIoTExperience />;
    default:
      return null;
  }
}
