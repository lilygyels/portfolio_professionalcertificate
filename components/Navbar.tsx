"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { navLinks } from "./data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean) as Element[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const navItems = (
    <>
      {navLinks.map((link) => (
        <a
          key={link.href}
          href={link.href}
          onClick={() => setOpen(false)}
          className={`relative rounded-full px-3 py-2 text-sm font-medium transition ${
            active === link.href ? "text-white" : "text-slate-300 hover:text-white"
          }`}
        >
          {active === link.href ? (
            <motion.span
              layoutId="active-nav"
              className="absolute inset-0 -z-10 rounded-full bg-white/10"
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
            />
          ) : null}
          {link.label}
        </a>
      ))}
    </>
  );

  return (
    <header className="fixed left-0 right-0 top-0 z-40 px-4 py-4">
      <nav className="container-shell glass-panel flex items-center justify-between rounded-full px-4 py-3">
        <a href="#home" className="font-[var(--font-display)] text-lg font-bold text-white">
          T<span className="text-cyan-300">.</span>P<span className="text-cyan-300">.</span>G
        </a>

        <div className="hidden items-center gap-1 lg:flex">{navItems}</div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/10 lg:hidden"
            aria-label="Open menu"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="container-shell glass-panel mt-3 grid gap-1 rounded-3xl p-3 lg:hidden"
          >
            {navItems}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
