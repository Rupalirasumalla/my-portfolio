
"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const Scene = dynamic(() => import("../3d/Scene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center text-[#EDE3C8]/60">
      Loading 3D experience...
    </div>
  ),
});

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#1B2A3D] text-[#EDE3C8]"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-20 h-96 w-96 rounded-full bg-[#5C1F2E]/35 blur-[140px]" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[#EDE3C8]/5 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pb-20 pt-32 md:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-2">

          {/* Left content */}
          <div className="relative z-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#EDE3C8]/15 bg-[#EDE3C8]/5 px-4 py-2 backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-[#B97885] shadow-[0_0_12px_#B97885]" />

              <span className="text-xs tracking-[0.2em] text-[#EDE3C8]/70">
                AI & FULL-STACK DEVELOPER
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="max-w-3xl text-6xl font-bold leading-[0.95] tracking-[-0.07em] text-[#EDE3C8] sm:text-7xl md:text-8xl"
            >
              BUILDING
              <br />
              BEYOND THE
              <br />
              <span className="text-[#B97885]">CODE.</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-8 max-w-lg text-base leading-8 text-[#EDE3C8]/70 md:text-lg"
            >
              I build intelligent digital experiences by combining
              artificial intelligence, creative engineering, and
              full-stack development.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-full border border-[#5C1F2E] bg-[#5C1F2E] px-7 py-4 font-semibold text-[#EDE3C8] transition-all duration-300 hover:scale-105 hover:border-[#EDE3C8] hover:bg-[#EDE3C8] hover:text-[#1B2A3D]"
              >
                Explore Projects

                <ArrowUpRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-3 rounded-full border border-[#EDE3C8]/25 px-7 py-4 text-[#EDE3C8] transition-all duration-300 hover:border-[#B97885] hover:text-[#B97885]"
              >
                Let's Talk
                <ArrowUpRight size={18} />
              </a>
            </motion.div>
          </div>

          {/* Right 3D scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="relative h-[380px] w-full sm:h-[480px] lg:h-[600px]"
          >
            <div className="absolute inset-0 rounded-full bg-[#EDE3C8]/8 blur-[100px]" />

            <div className="relative z-10 h-full w-full">
              <Scene />
            </div>

            {/* Floating status card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="glass-panel absolute bottom-8 left-0 z-20 rounded-2xl border border-[#EDE3C8]/15 bg-[#22354B]/80 p-4 shadow-2xl"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#5C1F2E] text-[#EDE3C8]">
                  <span className="text-xl">✳</span>
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#EDE3C8]">
                    Creating the future
                  </p>

                  <p className="text-xs text-[#EDE3C8]/60">
                    One project at a time
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom scroll indicator */}
        <motion.a
          href="#projects"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[#EDE3C8]/60 transition-colors hover:text-[#B97885]"
        >
          <span className="text-[10px] tracking-[0.3em]">
            SCROLL TO EXPLORE
          </span>

          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown size={17} />
          </motion.div>
        </motion.a>
      </div>
    </section>
  );
}
