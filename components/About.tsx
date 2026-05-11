"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const points = [
  "Computer science foundation with a practical product-building mindset.",
  "Driven by clean interfaces, accessible UX, and maintainable engineering.",
  "Career goal: useful software with teams that care about craft and impact.",
];

export default function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="container-shell">
        <SectionHeading
          eyebrow="About"
          title="A developer who blends engineering clarity with design taste."
          description="I enjoy turning ambiguous ideas into crisp, usable products and bringing thoughtful motion, structure, and performance into every interface."
        />
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65 }}
            className="glass-panel overflow-hidden rounded-[2rem] p-4"
          >
            <Image
              src="/images/about.jpeg"
              alt="Developer workspace illustration"
              width={900}
              height={780}
              className="h-auto w-full rounded-[1.5rem]"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65 }}
            className="space-y-6"
          >
            <p className="text-lg leading-9 text-slate-300">
              I am a frontend developer / UI/UX designer focused on building polished, reliable web
              applications. My work sits at the intersection of frontend architecture,
              product design, and user-first problem solving.
            </p>
            <p className="text-lg leading-9 text-slate-300">
              My education has given me a strong base in programming, databases, and
              software engineering. Beyond coursework, I keep sharpening my skills through
              workshops, event participation, internships, and shipping practical projects.
            </p>
            <div className="grid gap-4">
              {points.map((point, index) => (
                <motion.div
                  key={point}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="rounded-2xl border border-white/10 bg-white/6 p-5 text-slate-200"
                >
                  {point}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
