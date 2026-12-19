
"use client";

import { motion } from "framer-motion";

export default function AboutIntro() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#1B2A3D] px-6 py-24 text-[#EDE3C8] md:px-16 lg:px-28"
    >
      {/* Subtle background decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#5C1F2E]/20 blur-[140px]" />

      <div className="relative mx-auto w-full max-w-6xl">

        {/* HELLO heading */}
        <motion.h2
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-[clamp(5rem,14vw,11rem)] font-black leading-[0.85] tracking-[-0.075em] text-[#EDE3C8]"
          style={{
            fontFamily: "Arial, Helvetica, sans-serif",
          }}
        >
          HELLO,
        </motion.h2>

        {/* Handwritten introduction */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="mt-3"
        >
          <h3
            className="text-[clamp(3rem,7vw,5.5rem)] leading-tight text-[#B97885]"
            style={{
               fontFamily: "'Westhamp', cursive",
            }}
          >
            Rupali here!
          </h3>
        </motion.div>

        {/* About paragraph */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-10 max-w-3xl space-y-5 text-base leading-relaxed text-[#EDE3C8]/70 md:text-lg"
        >
          <p className="font-semibold text-[#EDE3C8]">
            I'm an Artificial Intelligence and Machine Learning engineering
            student who loves exploring technology and building things that
            make a difference.
          </p>

          <p>
            I'm passionate about Artificial Intelligence, full-stack
            development and experimenting with emerging technologies. I enjoy
            turning ideas into practical projects, exploring how things work
            and constantly challenging myself to learn something new.
          </p>

          <p>
            For me, every project is an opportunity to learn, create and make
            something meaningful.
          </p>
        </motion.div>

        {/* Technology identity */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-10 text-xs font-semibold uppercase tracking-[0.22em] text-[#B97885]"
        >
          AI & ML · DEVELOPMENT · CREATIVITY
        </motion.p>

      </div>
    </section>
  );
}
