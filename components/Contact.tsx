"use client";

import { FormEvent, useState } from "react";
import emailjs from "@emailjs/browser";
import { AnimatePresence, motion } from "framer-motion";
import { FiMail, FiSend } from "react-icons/fi";
import SectionHeading from "./SectionHeading";
import { socials } from "./data";

type Toast = {
  type: "success" | "error";
  message: string;
};

export default function Contact() {
  const [toast, setToast] = useState<Toast | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    const form = event.currentTarget;
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    try {
      if (serviceId && templateId && publicKey) {
        await emailjs.sendForm(serviceId, templateId, form, { publicKey });
      }
      form.reset();
      setToast({
        type: "success",
        message: serviceId ? "Message sent successfully." : "Demo message captured. Add EmailJS keys to send live email.",
      });
    } catch {
      setToast({ type: "error", message: "Message failed to send. Please try again or email me directly." });
    } finally {
      setLoading(false);
      window.setTimeout(() => setToast(null), 4200);
    }
  };

  return (
    <section id="contact" className="section-pad relative">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Contact"
          title="Have a project in mind? Let us build something polished."
          description="Send a message for freelance work, internships, product collaborations, or anything that needs a careful developer's hands."
        />
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
          <motion.aside
            initial={{ opacity: 0, x: -26 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="glass-panel rounded-[1.75rem] p-7"
          >
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-cyan-300/14 text-2xl text-cyan-100">
              <FiMail />
            </div>
            <h3 className="mt-7 text-2xl font-bold text-white">Let us talk.</h3>
            <p className="mt-4 leading-8 text-slate-300">
              I am open to frontend, full stack, blockchain, and UI/UX opportunities.
              Share the goal, timeline, and any links that help me understand the work.
            </p>
            <div className="mt-7 grid gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/6 p-4 text-slate-200 transition hover:border-cyan-300/30 hover:bg-white/10"
                >
                  <social.icon className="text-xl text-cyan-200" />
                  {social.label}
                </a>
              ))}
            </div>
          </motion.aside>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 26 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="glass-panel rounded-[1.75rem] p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-slate-200">
                Name
                <input
                  required
                  name="from_name"
                  placeholder="Your name"
                  className="rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/50"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-slate-200">
                Email
                <input
                  required
                  type="email"
                  name="reply_to"
                  placeholder="tandinpemagyalmo@gmail.com"
                  className="rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/50"
                />
              </label>
            </div>
            <label className="mt-5 grid gap-2 text-sm font-semibold text-slate-200">
              Message
              <textarea
                required
                name="message"
                rows={7}
                placeholder="Tell me about your project..."
                className="resize-none rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/50"
              />
            </label>
            <button
              type="submit"
              disabled={loading}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-6 py-3 font-semibold text-white shadow-[0_18px_48px_rgba(99,102,241,0.32)] transition hover:scale-[1.01] disabled:cursor-wait disabled:opacity-70 sm:w-auto"
            >
              <FiSend /> {loading ? "Sending..." : "Send Message"}
            </button>
          </motion.form>
        </div>
      </div>

      <AnimatePresence>
        {toast ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className={`fixed bottom-6 left-1/2 z-50 w-[min(92vw,420px)] -translate-x-1/2 rounded-2xl border px-5 py-4 text-sm font-semibold shadow-2xl backdrop-blur ${
              toast.type === "success"
                ? "border-cyan-300/30 bg-cyan-950/80 text-cyan-50"
                : "border-rose-300/30 bg-rose-950/80 text-rose-50"
            }`}
          >
            {toast.message}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
