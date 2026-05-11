"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { services } from "./data";

export default function Services() {
  return (
    <section id="services" className="section-pad relative">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Services"
          title="Focused services for modern teams and founders."
          description="From first prototype to production launch, I help shape interfaces and systems that feel premium and work reliably."
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass-panel group relative overflow-hidden rounded-3xl p-6"
            >
              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent opacity-0 transition group-hover:opacity-100" />
              <div className="mb-7 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-violet-500/28 to-cyan-300/18 text-3xl text-cyan-100 shadow-[0_0_36px_rgba(99,102,241,0.22)]">
                <service.icon />
              </div>
              <h3 className="text-xl font-bold text-white">{service.title}</h3>
              <p className="mt-4 leading-7 text-slate-300">{service.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
