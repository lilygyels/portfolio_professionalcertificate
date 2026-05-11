"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUp,
  ExternalLink,
  Play,
} from "lucide-react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  competitiveCards,
  expenseMateProject,
  impactStats,
  iterations,
  onboardingSteps,
  overviewCards,
  palette,
  personas,
  problemCards,
  projectDetails,
  reflectionCards,
  researchInsights,
  roadmap,
  screens,
  wireframes,
} from "./expenseMateData";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "research", label: "Research" },
  { id: "wireframes", label: "Wireframes" },
  { id: "designs", label: "Designs" },
  { id: "system", label: "System" },
  { id: "prototype", label: "Prototype" },
  { id: "impact", label: "Impact" },
];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
};

function CaseSection({
  id,
  eyebrow,
  title,
  description,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 py-16 sm:py-24">
      <motion.div
        variants={reveal}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mb-10 max-w-3xl"
      >
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-cyan-200">
          {eyebrow}
        </p>
        <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">
            {description}
          </p>
        ) : null}
      </motion.div>
      {children}
    </section>
  );
}

function AnimatedStat({ value, suffix, label }: (typeof impactStats)[number]) {
  const [display, setDisplay] = useState(0);
  const spring = useSpring(0, { stiffness: 80, damping: 18 });

  useMotionValueEvent(spring, "change", (latest) => {
    setDisplay(Number(latest.toFixed(value % 1 === 0 ? 0 : 1)));
  });

  return (
    <motion.div
      onViewportEnter={() => spring.set(value)}
      viewport={{ once: true }}
      className="rounded-[2rem] border border-white/12 bg-white/8 p-7 shadow-xl shadow-black/20 backdrop-blur-xl"
    >
      <p className="text-5xl font-semibold tracking-[-0.05em] text-white">
        {display}
        {suffix}
      </p>
      <p className="mt-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
        {label}
      </p>
    </motion.div>
  );
}

export default function ExpenseMateCaseStudy() {
  const [active, setActive] = useState("overview");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, 90]);

  const sectionIds = useMemo(() => sections.map((section) => section.id), []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 },
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [sectionIds]);

  return (
    <main
      className="dark min-h-screen overflow-hidden bg-[#060711] text-white"
    >
      <motion.div
        style={{ scaleX: progress }}
        className="fixed left-0 top-0 z-[70] h-1 w-full origin-left bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-300"
      />

      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <motion.div
          animate={{ x: [0, 40, -20, 0], y: [0, -20, 24, 0], scale: [1, 1.08, 0.98, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-28 top-20 h-96 w-96 rounded-full bg-violet-500/25 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -30, 26, 0], y: [0, 30, -18, 0], scale: [1, 0.95, 1.12, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-32 top-40 h-[30rem] w-[30rem] rounded-full bg-cyan-400/20 blur-3xl"
        />
      </div>

      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full border border-white/12 bg-[#090d19]/76 px-3 py-3 shadow-lg shadow-black/20 backdrop-blur-2xl">
          <Button href="/#projects" variant="ghost" size="sm" className="text-slate-200">
            <ArrowLeft className="h-4 w-4" /> Projects
          </Button>
          <div className="hidden items-center gap-1 overflow-x-auto lg:flex">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={cn(
                  "rounded-full px-3 py-2 text-sm font-semibold transition",
                  active === section.id
                    ? "bg-white text-slate-950"
                    : "text-slate-300 hover:bg-white/10",
                )}
              >
                {section.label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <div className="relative z-10 mx-auto max-w-7xl px-4">
        <section className="grid min-h-screen items-center gap-12 pb-20 pt-32 lg:grid-cols-[1.02fr_0.98fr]">
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <Badge className="border-cyan-300/25 bg-cyan-300/12 text-cyan-100">
              {expenseMateProject.category}
            </Badge>
            <h1 className="mt-6 text-5xl font-semibold tracking-[-0.06em] text-white sm:text-7xl lg:text-8xl">
              {expenseMateProject.title}
            </h1>
            <p className="mt-5 text-xl font-semibold text-violet-200">
              {expenseMateProject.subtitle}
            </p>
            <p className="mt-7 max-w-2xl text-lg leading-9 text-slate-300 sm:text-2xl sm:leading-10">
              {expenseMateProject.heroDescription}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="#overview" size="lg">
                Read Case Study
              </Button>
              <Button href="#prototype" variant="secondary" size="lg">
                <Play className="h-4 w-4" /> Prototype
              </Button>
            </div>
          </motion.div>

          <motion.div
            style={{ y: heroY }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-violet-500/45 via-blue-500/22 to-cyan-300/35 blur-3xl" />
            <Card className="relative overflow-hidden rounded-[2.5rem] border-white/18 p-4">
              <Image
                src="/images/expensemate-hero.png"
                alt="ExpenseMate mobile app mockup"
                width={920}
                height={980}
                priority
                className="h-auto w-full rounded-[2rem]"
              />
            </Card>
          </motion.div>
        </section>

        <CaseSection
          id="overview"
          eyebrow="Project Overview"
          title="Expense tracking, spending patterns, and sustainable insights in one calm mobile flow."
          description="ExpenseMate is a mobile application designed to help users track expenses, monitor spending patterns, and gain financial insights through an intuitive interface."
        >
          <div className="grid gap-5 md:grid-cols-3">
            {overviewCards.map((card, index) => (
              <motion.div
                key={card.title}
                variants={reveal}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
              >
                <Card className="h-full p-6">
                  <card.icon className="h-8 w-8 text-cyan-200" />
                  <h3 className="mt-6 text-xl font-semibold text-white">{card.title}</h3>
                  <p className="mt-3 leading-7 text-slate-300">{card.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {projectDetails.map((detail) => (
              <Card key={detail.label} className="p-5">
                <detail.icon className="h-5 w-5 text-violet-200" />
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                  {detail.label}
                </p>
                <p className="mt-2 text-sm font-semibold leading-6 text-white">{detail.value}</p>
              </Card>
            ))}
          </div>
        </CaseSection>

        <CaseSection id="problem" eyebrow="Problem Statement" title="The product needed to make finance feel approachable, useful, and personal.">
          <div className="grid gap-5 lg:grid-cols-3">
            {problemCards.map((card) => (
              <Card key={card.title} className="border-l-4 border-l-cyan-400 p-6">
                <card.icon className="h-7 w-7 text-cyan-200" />
                <h3 className="mt-5 text-xl font-semibold text-white">{card.title}</h3>
                {card.description ? (
                  <p className="mt-4 leading-7 text-slate-300">{card.description}</p>
                ) : (
                  <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
                    {card.points?.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                )}
              </Card>
            ))}
          </div>
        </CaseSection>

        <CaseSection id="research" eyebrow="User Research" title="Research clarified who we were designing for and what confidence meant to them.">
          <div className="grid gap-5 lg:grid-cols-2">
            {personas.map((persona) => (
              <Card key={persona.name} className="p-6">
                <div className="flex items-center gap-4">
                  <Image src={persona.avatar} alt={persona.name} width={88} height={88} className="rounded-3xl" />
                  <div>
                    <h3 className="text-2xl font-semibold text-white">{persona.name}</h3>
                    <p className="text-slate-400">{persona.role}</p>
                  </div>
                </div>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <p className="font-semibold text-white">Goals</p>
                    <ul className="mt-3 space-y-2 text-sm text-slate-300">
                      {persona.goals.map((goal) => <li key={goal}>{goal}</li>)}
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-white">Pain points</p>
                    <ul className="mt-3 space-y-2 text-sm text-slate-300">
                      {persona.painPoints.map((pain) => <li key={pain}>{pain}</li>)}
                    </ul>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {researchInsights.map((insight) => (
              <Card key={insight.title} className="p-6">
                <insight.icon className="h-7 w-7 text-violet-200" />
                <p className="mt-5 text-4xl font-semibold tracking-[-0.04em] text-white">
                  {insight.metric}
                </p>
                <h3 className="mt-2 font-semibold text-white">{insight.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{insight.detail}</p>
              </Card>
            ))}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {competitiveCards.map((card) => (
              <Card key={card.title} className="p-6">
                <card.icon className="h-7 w-7 text-emerald-300" />
                <h3 className="mt-5 text-lg font-semibold text-white">{card.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{card.detail}</p>
              </Card>
            ))}
          </div>
        </CaseSection>

        <CaseSection id="wireframes" eyebrow="Wireframes" title="Wireframes (Low-Fidelity)">
          <div className="grid gap-6 lg:grid-cols-2">
            {wireframes.map((wireframe) => (
              <Card key={wireframe.title} className="group overflow-hidden p-4">
                <div className="overflow-hidden rounded-[1.5rem] bg-white/6">
                  <Image
                    src={wireframe.image}
                    alt={wireframe.title}
                    width={900}
                    height={620}
                    className="h-auto w-full transition duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">{wireframe.title}</h3>
                <p className="mt-2 leading-7 text-slate-300">{wireframe.caption}</p>
              </Card>
            ))}
          </div>
        </CaseSection>

        <CaseSection id="designs" eyebrow="High-Fidelity Designs" title="Final mobile screens with a calm financial rhythm.">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ show: { transition: { staggerChildren: 0.08 } } }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5"
          >
            {screens.map((screen, index) => (
              <motion.div key={screen.title} variants={reveal} whileHover={{ y: -10, rotate: index % 2 ? 1.5 : -1.5 }}>
                <Card className="overflow-hidden p-3">
                  <Image src={screen.image} alt={screen.title} width={380} height={780} className="h-auto w-full rounded-[1.7rem]" />
                </Card>
                <p className="mt-4 text-center text-sm font-semibold text-slate-300">{screen.title}</p>
              </motion.div>
            ))}
          </motion.div>
        </CaseSection>

        <CaseSection id="system" eyebrow="Design System" title="A compact system for clarity, confidence, and sustainable cues.">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
            <Card className="p-6">
              <h3 className="text-xl font-semibold text-white">Color Palette</h3>
              <div className="mt-5 grid gap-3">
                {palette.map((color) => (
                  <div key={color.value} className="flex items-center justify-between rounded-2xl bg-slate-950/5 p-3 dark:bg-white/6">
                    <div className="flex items-center gap-3">
                      <span className="h-10 w-10 rounded-full border border-white/20" style={{ background: color.value }} />
                      <span className="font-semibold text-slate-100">{color.name}</span>
                    </div>
                    <code className="text-sm text-slate-400">{color.value}</code>
                  </div>
                ))}
              </div>
            </Card>
            <div className="grid gap-6">
              <Card className="p-6">
                <h3 className="text-xl font-semibold text-white">Typography</h3>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  {["Inter Bold", "Inter Medium", "Inter Regular"].map((font, index) => (
                    <div key={font} className="rounded-2xl bg-slate-950/5 p-4 dark:bg-white/6">
                      <p className={cn("text-2xl text-white", index === 0 && "font-bold", index === 1 && "font-medium")}>
                        Aa
                      </p>
                      <p className="mt-2 text-sm text-slate-400">{font}</p>
                    </div>
                  ))}
                </div>
              </Card>
              <Card className="p-6">
                <h3 className="text-xl font-semibold text-white">UI Components & Spacing</h3>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Button>Primary Action</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Badge className="text-slate-200">8px spacing grid</Badge>
                  <Badge className="text-slate-200">Rounded 24px cards</Badge>
                </div>
              </Card>
            </div>
          </div>
        </CaseSection>

        <CaseSection id="onboarding" eyebrow="Onboarding Flow" title="A four-step path from welcome to ready-to-track.">
          <Card className="p-6 sm:p-8">
            <div className="relative grid gap-6 md:grid-cols-4">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: "easeOut" }}
                className="absolute left-8 right-8 top-6 hidden h-1 origin-left rounded-full bg-gradient-to-r from-violet-500 to-cyan-300 md:block"
              />
              {onboardingSteps.map((step, index) => (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative rounded-3xl bg-slate-950/5 p-5 text-center dark:bg-white/6"
                >
                  <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 font-bold text-white">
                    {index + 1}
                  </span>
                  <p className="mt-4 font-semibold text-white">{step}</p>
                </motion.div>
              ))}
            </div>
          </Card>
        </CaseSection>

        <CaseSection id="prototype" eyebrow="Interactive Prototype" title="Prototype preview and Figma embed support.">
          <Card className="grid gap-8 overflow-hidden p-5 lg:grid-cols-[1.1fr_0.9fr] lg:p-8">
            <Image src="/images/prototype-preview.png" alt="ExpenseMate prototype preview" width={900} height={620} className="rounded-[1.8rem]" />
            <div className="flex flex-col justify-center">
              <h3 className="text-3xl font-semibold tracking-[-0.03em] text-white">Tap through the core money flow.</h3>
              <p className="mt-4 leading-8 text-slate-300">
                The prototype covers onboarding, expense entry, category tracking, report review, and sustainability insights. Replace the URL with your real Figma prototype link when ready.
              </p>
              <div className="mt-7">
                <Button href={expenseMateProject.prototypeUrl} target="_blank" rel="noreferrer">
                  Open Prototype <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        </CaseSection>

        <CaseSection id="iterations" eyebrow="Iterations & Rationale" title="Design decisions shaped by testing, not decoration.">
          <div className="grid gap-6">
            {iterations.map((iteration) => (
              <Card key={iteration.title} className="p-6">
                <h3 className="text-2xl font-semibold text-white">{iteration.title}</h3>
                <div className="mt-5 grid gap-4 lg:grid-cols-2">
                  <div className="rounded-3xl border border-rose-300/20 bg-rose-400/8 p-5">
                    <p className="text-sm font-bold uppercase tracking-[0.18em] text-rose-200">Before</p>
                    <p className="mt-3 leading-7 text-slate-300">{iteration.before}</p>
                  </div>
                  <div className="rounded-3xl border border-emerald-300/20 bg-emerald-400/8 p-5">
                    <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-200">After</p>
                    <p className="mt-3 leading-7 text-slate-300">{iteration.after}</p>
                  </div>
                </div>
                <p className="mt-5 leading-7 text-slate-300">
                  <span className="font-semibold text-white">Rationale:</span> {iteration.rationale}
                </p>
                <p className="mt-2 leading-7 text-cyan-200">
                  <span className="font-semibold">Testing insight:</span> {iteration.insight}
                </p>
              </Card>
            ))}
          </div>
        </CaseSection>

        <CaseSection id="impact" eyebrow="Impact & Results" title="Measured improvements from the final prototype.">
          <div className="grid gap-5 md:grid-cols-3">
            {impactStats.map((stat) => <AnimatedStat key={stat.label} {...stat} />)}
          </div>
        </CaseSection>

        <CaseSection id="reflections" eyebrow="Reflections & Learnings" title="What this case study revealed.">
          <div className="grid gap-5 md:grid-cols-3">
            {reflectionCards.map((card) => (
              <Card key={card.title} className="p-6">
                <card.icon className="h-7 w-7 text-cyan-200" />
                <h3 className="mt-5 text-xl font-semibold text-white">{card.title}</h3>
                <p className="mt-3 leading-7 text-slate-300">{card.detail}</p>
              </Card>
            ))}
          </div>
        </CaseSection>

        <CaseSection id="future" eyebrow="Future Considerations" title="Roadmap ideas for a stronger product loop.">
          <div className="grid gap-5 md:grid-cols-3">
            {roadmap.map((item) => (
              <Card key={item.title} className="p-6">
                <item.icon className="h-7 w-7 text-violet-200" />
                <h3 className="mt-5 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-300">{item.detail}</p>
              </Card>
            ))}
          </div>
        </CaseSection>
      </div>

      <a
        href="#"
        aria-label="Back to top"
        className="fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full bg-white text-slate-950 shadow-xl transition hover:-translate-y-1"
      >
        <ArrowUp className="h-5 w-5" />
      </a>
    </main>
  );
}


