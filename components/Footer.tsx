"use client";

import { FiArrowUp } from "react-icons/fi";
import { navLinks, socials } from "./data";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#050611]/70 py-10 backdrop-blur">
      <div className="container-shell flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
        <div>
          <a href="#home" className="font-[var(--font-display)] text-xl font-bold text-white">
            T<span className="text-cyan-300">.</span>P<span className="text-cyan-300">.</span>G
          </a>
          <p className="mt-2 text-sm text-slate-400">
            Copyright {new Date().getFullYear()} Tandin Pema Gyalmo. All rights reserved.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {navLinks.slice(0, 5).map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-slate-300 transition hover:text-cyan-200">
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={social.label}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/6 text-slate-200 transition hover:text-cyan-200"
            >
              <social.icon />
            </a>
          ))}
          <a
            href="#home"
            aria-label="Back to top"
            className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#0b1022] transition hover:bg-cyan-100"
          >
            <FiArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
