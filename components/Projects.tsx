"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowRight, FiExternalLink, FiLayers } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import SectionHeading from "./SectionHeading";
import { projects } from "./data";

const filters = ["All", "UI/UX"];

export default function Projects() {
  const [active, setActive] = useState("All");
  const visibleProjects = useMemo(
    () => projects.filter((project) => active === "All" || project.category === active),
    [active],
  );

  return (
    <section id="projects" className="section-pad relative">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work built for polish, performance, and clarity."
          description="A curated set of projects covering full stack apps, responsive frontends, blockchain interfaces, and design systems."
        />

        <div className="mb-9 flex flex-wrap justify-center gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActive(filter)}
              className={`rounded-full border px-5 py-2 text-sm font-semibold transition ${
                active === filter
                  ? "border-cyan-300/40 bg-cyan-300/14 text-cyan-100"
                  : "border-white/10 bg-white/6 text-slate-300 hover:bg-white/10"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => {
              const isCaseStudy = Boolean(project.caseStudy);

              return (
              <motion.article
                layout
                key={project.title}
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 20 }}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.45 }}
                className={`glass-panel group overflow-hidden rounded-[1.75rem] ${
                  isCaseStudy ? "relative md:col-span-2" : ""
                }`}
              >
                {isCaseStudy ? (
                  <div className="absolute inset-0 rounded-[1.75rem] bg-gradient-to-r from-violet-500/20 via-cyan-400/10 to-emerald-300/20 opacity-80 blur-2xl" />
                ) : null}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    width={900}
                    height={560}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060711]/80 via-transparent to-transparent" />
                </div>
                <div className="relative p-6">
                  <p className="mb-2 text-sm font-semibold text-cyan-200">
                    {project.displayCategory ?? project.category}
                  </p>
                  <h3 className="text-2xl font-bold text-white md:text-3xl">{project.title}</h3>
                  {"subtitle" in project && project.subtitle ? (
                    <p className="mt-1 font-semibold text-violet-100">{project.subtitle}</p>
                  ) : null}
                  <p className="mt-3 max-w-3xl leading-7 text-slate-300">{project.description}</p>
                  {"documentation" in project && project.documentation ? (
                    <div className="mt-6 grid gap-5 lg:grid-cols-2">
                      <div>
                        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                          Included Documentation
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {project.documentation.map((item) => (
                            <span
                              key={item}
                              className="rounded-full border border-white/10 bg-white/8 px-3 py-1 text-xs font-semibold text-slate-200"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                          Key Features
                        </p>
                        <div className="grid gap-2 sm:grid-cols-2">
                          {project.features?.map((feature) => (
                            <span key={feature} className="text-sm text-slate-300">
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : null}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span key={tech} className="rounded-full bg-white/8 px-3 py-1 text-xs text-slate-200">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.caseStudy ? (
                      <a
                        href={project.caseStudy}
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_18px_44px_rgba(99,102,241,0.28)] transition hover:-translate-y-1"
                      >
                        View Case Study <FiArrowRight />
                      </a>
                    ) : (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
                      >
                        <FaGithub /> GitHub
                      </a>
                    )}
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#0b1022] transition hover:bg-cyan-100"
                    >
                      <FiExternalLink /> {project.prototypeLabel ?? (project.caseStudy ? "Interactive Prototype" : "Live Demo")}
                    </a>
                    {project.wireframes ? (
                      <a
                        href={project.wireframes}
                        className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
                      >
                        <FiLayers /> {project.wireframesLabel ?? "View Wireframes"}
                      </a>
                    ) : null}
                  </div>
                </div>
              </motion.article>
            );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
