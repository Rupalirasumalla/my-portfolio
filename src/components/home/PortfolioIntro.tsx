
"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

const particles = [
  { left: "8%", top: "20%", delay: 0 },
  { left: "18%", top: "75%", delay: 1 },
  { left: "29%", top: "15%", delay: 0.5 },
  { left: "42%", top: "85%", delay: 1.5 },
  { left: "58%", top: "12%", delay: 0.8 },
  { left: "72%", top: "78%", delay: 0.3 },
  { left: "86%", top: "25%", delay: 1.2 },
  { left: "94%", top: "65%", delay: 0.7 },
];

export default function PortfolioIntro() {
  const word = "PORTFOLIO";

  return (
    <section
      id="intro"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#1B2A3D] px-4"
    >
      {/* Background glow */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.06, 0.13, 0.06],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[550px] w-[550px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#5C1F2E] blur-[150px]"
      />

      <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#EDE3C8]/5 blur-[120px]" />

      {/* Floating particles */}
      {particles.map((particle, index) => (
        <motion.div
          key={index}
          className="absolute h-1.5 w-1.5 rounded-full bg-[#EDE3C8] shadow-[0_0_15px_rgba(237,227,200,0.45)]"
          style={{
            left: particle.left,
            top: particle.top,
          }}
          animate={{
            opacity: [0.15, 0.75, 0.15],
            scale: [0.7, 1.5, 0.7],
            y: [0, -25, 0],
          }}
          transition={{
            duration: 5 + (index % 3),
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Main typography */}
      <div className="relative z-10 flex w-full flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-14 text-[10px] tracking-[0.5em] text-[#EDE3C8]/65 sm:text-xs"
        >
          WELCOME TO MY CREATIVE WORLD
        </motion.p>

        <h1
          className="flex justify-center whitespace-nowrap text-[clamp(3.2rem,12.5vw,11rem)] font-normal leading-none tracking-[-0.075em]"
          style={{
            fontFamily: "'Fresca', sans-serif",
          }}
          aria-label="Portfolio"
        >
          {word.split("").map((letter, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 45, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 0.9,
                delay: 0.4 + index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block bg-gradient-to-b from-[#EDE3C8] via-[#EDE3C8] to-[#B97885] bg-clip-text text-transparent"
            >
              {letter}
            </motion.span>
          ))}
        </h1>

        {/* Burgundy underline */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.4, delay: 1.8 }}
          className="mt-12 h-px w-[min(320px,65vw)] origin-center bg-gradient-to-r from-transparent via-[#B97885] to-transparent shadow-[0_0_18px_rgba(185,120,133,0.4)]"
        />

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="mt-8 text-[9px] tracking-[0.4em] text-[#EDE3C8]/65 sm:text-xs"
        >
          CREATIVITY · CODE · INNOVATION
        </motion.p>

        {/* Scroll indicator */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.6, duration: 1 }}
          className="mt-24 flex flex-col items-center gap-4 text-[#EDE3C8]/60 transition-colors hover:text-[#B97885]"
        >
          <span className="text-[9px] tracking-[0.35em]">
            SCROLL TO EXPLORE
          </span>

          <motion.div
            animate={{ y: [0, 9, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <ArrowDown size={20} />
          </motion.div>
        </motion.a>
      </div>

      {/* Corner labels */}
      <div className="absolute bottom-8 left-8 text-[9px] tracking-[0.2em] text-[#EDE3C8]/40">
        EST. 2026
      </div>

      <div className="absolute bottom-8 right-8 text-[9px] tracking-[0.2em] text-[#EDE3C8]/40">
        PORTFOLIO / 001
      </div>
    </section>
  );
}
