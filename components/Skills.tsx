"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { skills } from "./data";

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I use to craft refined digital products."
          description="A balanced stack for design-led frontend work, full stack features, collaborative workflows, and production deployment."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {skills.map((skill, index) => (
            <motion.article
              key={skill.name}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.035 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass-panel group rounded-3xl p-5"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-2xl text-cyan-200 transition group-hover:bg-cyan-300/15">
                  <skill.icon />
                </div>
                <span className="text-sm font-semibold text-slate-300">{skill.level}%</span>
              </div>
              <h3 className="text-lg font-semibold text-white">{skill.name}</h3>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-violet-400 to-cyan-300"
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
