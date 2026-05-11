"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { experienceSections } from "./data";

export default function Timeline() {
  return (
    <section id="experience" className="section-pad relative">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Experience"
          title="Experience, education, projects, certifications, and leadership."
          description="A complete overview of my professional practice, academic journey, project work, achievements, and community participation."
        />

        <div className="space-y-12">
          {experienceSections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: sectionIndex * 0.04 }}
            >
              <div className="mb-5 flex items-center gap-4">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent" />
                <h3 className="rounded-full border border-white/10 bg-white/8 px-5 py-2 text-center text-sm font-bold uppercase tracking-[0.22em] text-cyan-100">
                  {section.title}
                </h3>
                <span className="h-px flex-1 bg-gradient-to-r from-transparent via-violet-300/40 to-transparent" />
              </div>

              <div className="grid gap-5 lg:grid-cols-2">
                {section.items.map((item, itemIndex) => (
                  <motion.article
                    key={`${section.title}-${item.role}-${item.date}`}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: itemIndex * 0.04 }}
                    className="glass-panel rounded-3xl p-6"
                  >
                    <div className="mb-4 flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-violet-400/14 px-3 py-1 text-sm font-semibold text-violet-100">
                        {item.date}
                      </span>
                    </div>
                    <h4 className="text-xl font-bold leading-snug text-white">{item.role}</h4>
                    <p className="mt-2 text-sm font-semibold text-cyan-100">{item.organization}</p>

                    {item.bullets.length > 0 ? (
                      <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-300">
                        {item.bullets.map((bullet) => (
                          <li key={bullet} className="flex gap-3">
                            <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-200 shadow-[0_0_14px_rgba(103,232,249,0.8)]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </motion.article>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
