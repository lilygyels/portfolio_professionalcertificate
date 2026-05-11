"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FiArrowDownRight, FiDownload, FiSend } from "react-icons/fi";
import { roles, socials } from "./data";
import { useEffect, useState } from "react";

function TypingRoles() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const role = roles[roleIndex];
    const doneTyping = text === role;
    const doneDeleting = text === "";
    const delay = doneTyping && !deleting ? 1300 : deleting ? 34 : 72;

    const timer = window.setTimeout(() => {
      if (!deleting && doneTyping) {
        setDeleting(true);
        return;
      }
      if (deleting && doneDeleting) {
        setDeleting(false);
        setRoleIndex((index) => (index + 1) % roles.length);
        return;
      }
      setText((current) =>
        deleting ? role.slice(0, current.length - 1) : role.slice(0, current.length + 1),
      );
    }, delay);

    return () => window.clearTimeout(timer);
  }, [deleting, roleIndex, text]);

  return (
    <span className="text-cyan-200">
      {text}
      <span className="ml-1 inline-block h-7 w-[2px] translate-y-1 bg-cyan-200" />
    </span>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center pt-28">
      <div className="container-shell grid items-center gap-12 py-16 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="mb-5 inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100">
            Available for freelance and product teams
          </p>
          <h1 className="font-[var(--font-display)] text-5xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
            Tandin Pema Gyalmo
            <span className="gradient-text block">builds premium web experiences.</span>
          </h1>
          <p className="mt-6 text-xl font-semibold text-slate-200">
            <TypingRoles />
          </p>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            I create fast, elegant, and scalable digital products with a sharp eye for
            interface detail, clean architecture, and motion that makes software feel alive.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-6 py-3 font-semibold text-white shadow-[0_18px_48px_rgba(99,102,241,0.35)] transition hover:scale-[1.02]"
            >
              <FiSend /> Hire Me
            </a>
            <a
              href="/cv.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/14 bg-white/8 px-6 py-3 font-semibold text-white backdrop-blur transition hover:bg-white/14"
            >
              <FiDownload /> Download CV
            </a>
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/14 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              <FiArrowDownRight /> View Projects
            </a>
          </div>

          <div className="mt-8 flex gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/8 text-lg text-slate-200 transition hover:-translate-y-1 hover:border-cyan-300/40 hover:text-cyan-200"
              >
                <social.icon />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[430px]"
        >
          <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-violet-500/60 via-blue-500/35 to-cyan-300/50 blur-3xl" />
          <div className="glow-ring animate-float relative overflow-hidden rounded-[2rem] border border-white/16 bg-white/8 p-5 backdrop-blur-2xl">
            <Image
              src="/images/avatar.jpeg"
              alt="Tandin Pema Gyalmo developer avatar"
              width={760}
              height={860}
              priority
              className="h-auto w-full rounded-[1.45rem]"
            />
            {/* <div className="absolute bottom-8 left-8 right-8 rounded-2xl border border-white/12 bg-[#080b17]/72 p-4 backdrop-blur-xl">
              <p className="text-sm text-slate-300">Current focus</p>
              <p className="mt-1 font-semibold text-white">Next.js products, design systems, and Web3 UX</p>
            </div> */}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
