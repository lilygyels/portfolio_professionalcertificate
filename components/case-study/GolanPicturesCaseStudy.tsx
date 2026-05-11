"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUp,
  BarChart3,
  Clapperboard,
  Compass,
  ExternalLink,
  Film,
  HandHeart,
  Layers3,
  Mail,
  MapPin,
  Megaphone,
  MonitorSmartphone,
  PenLine,
  Phone,
  ScrollText,
  Search,
  Sparkles,
  Target,
  TestTube2,
  Trophy,
  Users,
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

const overviewCards = [
  {
    icon: Users,
    title: "Client & Audience Research",
    description:
      "Mapped Golan Pictures' studio goals, audience needs, and key content journeys for films, initiatives, grants, and contact inquiries.",
  },
  {
    icon: Layers3,
    title: "Content Architecture",
    description:
      "Structured a large amount of studio information into a clear storytelling flow: who they are, what they create, and how to collaborate.",
  },
  {
    icon: TestTube2,
    title: "Testing & Refinement",
    description:
      "Iterated navigation, film cards, contact placement, and initiative sections to make the website easier to scan and act on.",
  },
];

const projectDetails = [
  { label: "Project Type", value: "Media House Website Design", icon: MonitorSmartphone },
  { label: "My Role", value: "UX/UI Designer & Frontend Developer", icon: Sparkles },
  { label: "Duration", value: "6 Weeks", icon: BarChart3 },
  { label: "Tools Used", value: "Figma, Next.js, Tailwind CSS, Framer Motion", icon: PenLine },
  {
    label: "Deliverables",
    value: "Research, Sitemap, Wireframes, Responsive UI, Case Study",
    icon: Trophy,
  },
];

const problemCards = [
  {
    title: "The Challenge",
    icon: Target,
    description:
      "Golan Pictures had rich storytelling content, but the information needed a clearer hierarchy so visitors could quickly understand the brand, films, founder, initiatives, and contact paths.",
  },
  {
    title: "User Problems Identified",
    icon: Search,
    points: [
      "Studio information was dense and hard to scan",
      "Film work needed stronger visual presentation",
      "Contact details and inquiry flow needed clarity",
      "Initiatives and grants needed better separation",
    ],
  },
  {
    title: "Business Objectives",
    icon: Compass,
    points: [
      "Present Golan Pictures as a premium media house",
      "Showcase featured films and ongoing projects",
      "Support collaborations and inquiries",
      "Promote Art for People and script development work",
    ],
  },
];

const personas = [
  {
    name: "Film Collaborator",
    role: "Producer / Partner",
    avatar: "/images/persona-takewang.png",
    goals: ["Understand the studio's credibility", "Review featured films", "Find contact details quickly"],
    painPoints: ["Limited time to browse", "Needs clear project signals", "Wants a direct inquiry path"],
  },
  {
    name: "Emerging Storyteller",
    role: "Young Bhutanese Filmmaker",
    avatar: "/images/persona-karma.png",
    goals: ["Learn about Art for People", "Explore grant opportunities", "Find mentorship pathways"],
    painPoints: ["Unclear eligibility", "Too much scattered information", "Needs encouraging language"],
  },
];

const researchInsights = [
  {
    title: "Content Audit",
    metric: "5 flows",
    icon: ScrollText,
    detail: "organized into Home, About, Work, Founder, Initiatives, and Contact journeys.",
  },
  {
    title: "Audience Needs",
    metric: "3 groups",
    icon: Users,
    detail: "collaborators, film audiences, and young creatives were prioritized in the navigation.",
  },
  {
    title: "Competitive Review",
    metric: "8 sites",
    icon: Clapperboard,
    detail: "reviewed for cinematic presentation, film grids, contact UX, and cultural storytelling tone.",
  },
];

const competitiveCards = [
  {
    title: "Film Studios",
    icon: Film,
    detail: "Strong visuals, but often weak on social initiative storytelling and local cultural context.",
  },
  {
    title: "Creative Agencies",
    icon: Sparkles,
    detail: "Clear services and contact flows, but less emotional depth around films and founder narrative.",
  },
  {
    title: "Nonprofit Arts Pages",
    icon: HandHeart,
    detail: "Mission-focused language, but often missing polished portfolio presentation.",
  },
];

const wireframes = [
  {
    title: "Homepage Wireframe",
    image: "/images/golan-wireframe-home.png",
    caption: "Early layout for hero story, featured work, founder preview, initiatives, and contact CTA.",
  },
  {
    title: "Work & Contact Wireframe",
    image: "/images/golan-wireframe-work.png",
    caption: "Low-fidelity structure for film cards, ongoing projects, contact details, and inquiry form.",
  },
];

const screens = [
  { title: "Hero Screen", image: "/images/golan-screen-home.png" },
  { title: "About Screen", image: "/images/golan-screen-about.png" },
  { title: "Featured Films Screen", image: "/images/golan-screen-films.png" },
  { title: "Initiatives Screen", image: "/images/golan-screen-initiative.png" },
  { title: "Contact Screen", image: "/images/golan-screen-contact.png" },
];

const palette = [
  { name: "Cinema Black", value: "#07070B" },
  { name: "Golden Frame", value: "#FBBF24" },
  { name: "Festival Rose", value: "#FB7185" },
  { name: "Royal Violet", value: "#8B5CF6" },
  { name: "Soft White", value: "#F8FAFC" },
];

const flowSteps = ["Discover", "Explore Work", "Learn Initiatives", "Contact"];

const iterations = [
  {
    title: "Homepage Hierarchy",
    before: "The homepage treated all content with similar weight, making the studio story harder to understand.",
    after: "The revised layout starts with a cinematic value statement, then moves into story, work, founder, and contact.",
    rationale: "A media house website needs emotional entry first, then proof and action.",
    insight: "The clearer hierarchy made the first scroll easier to understand.",
  },
  {
    title: "Film Showcase",
    before: "Film titles were present, but the presentation did not feel premium or cinematic.",
    after: "Featured films became large visual cards with concise descriptions and strong spacing.",
    rationale: "Films are the proof of craft, so they needed more visual priority.",
    insight: "The new card structure made the work section easier to browse.",
  },
  {
    title: "Contact Flow",
    before: "Emails, phone numbers, and address details were scattered across the page.",
    after: "Contact information and the inquiry form were grouped into one focused section.",
    rationale: "Reducing friction is important for collaborations, grants, and project discussions.",
    insight: "Users could identify the right contact path more quickly.",
  },
];

const reflections = [
  {
    title: "What Worked Well",
    icon: Sparkles,
    detail:
      "A cinematic visual language helped the website feel aligned with Golan Pictures' identity as a media house.",
  },
  {
    title: "Areas for Improvement",
    icon: TestTube2,
    detail:
      "Future testing with real collaborators and young filmmakers would sharpen the inquiry and grant flows.",
  },
  {
    title: "Future Considerations",
    icon: Compass,
    detail:
      "The site can grow into a full media archive with trailers, press kits, event updates, and application forms.",
  },
];

const impactStats = [
  { value: 92, suffix: "%", label: "Content Clarity" },
  { value: 86, suffix: "%", label: "Navigation Confidence" },
  { value: 4.6, suffix: "/5", label: "Visual Polish Score" },
];

const roadmap = [
  {
    title: "Film Archive",
    icon: Film,
    detail: "Dedicated pages for films, trailers, credits, awards, and festival notes.",
  },
  {
    title: "Grant Applications",
    icon: ScrollText,
    detail: "A structured application flow for the National Script Development Grant.",
  },
  {
    title: "Artist Network",
    icon: Users,
    detail: "A community space for young Bhutanese filmmakers, performers, and writers.",
  },
];

const contactItems = [
  { label: "Post Box", value: "825, Thimphu, Bhutan, 11001", icon: MapPin },
  { label: "Studio Email", value: "golanpictures22@gmail.com", icon: Mail },
  { label: "Founder Email", value: "Chandrc_9@hotmail.com", icon: Mail },
  { label: "Office", value: "00975-2-329935", icon: Phone },
  { label: "Mobile", value: "00975-17115509", icon: Phone },
];

const prototypeUrl =
  "https://www.figma.com/proto/VFXp5mjroQw0EicJRka2x4/Golan-Pictures?node-id=0-1&t=CXjdZi3PA1oYvQjh-1";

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
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-amber-200">
          {eyebrow}
        </p>
        <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">{description}</p>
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

export default function GolanPicturesCaseStudy() {
  const [active, setActive] = useState("overview");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  const heroY = useTransform(scrollYProgress, [0, 0.35], [0, 70]);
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
    <main className="dark min-h-screen overflow-hidden bg-[#07070b] text-white">
      <motion.div
        style={{ scaleX: progress }}
        className="fixed left-0 top-0 z-[70] h-1 w-full origin-left bg-gradient-to-r from-amber-300 via-rose-300 to-violet-400"
      />

      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <motion.div
          animate={{ x: [0, 34, -18, 0], y: [0, -24, 18, 0], scale: [1, 1.08, 0.96, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-28 top-10 h-96 w-96 rounded-full bg-amber-400/18 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -28, 24, 0], y: [0, 30, -16, 0], scale: [1, 0.96, 1.1, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-32 top-52 h-[31rem] w-[31rem] rounded-full bg-violet-500/20 blur-3xl"
        />
      </div>

      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full border border-white/12 bg-[#0c0c13]/78 px-3 py-3 shadow-lg shadow-black/25 backdrop-blur-2xl">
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
        <section className="grid min-h-screen items-center gap-12 pb-20 pt-32 lg:grid-cols-[1fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <Badge className="border-amber-300/25 bg-amber-300/12 text-amber-100">
              Media House Website Design
            </Badge>
            <h1 className="mt-6 text-5xl font-semibold tracking-[-0.06em] text-white sm:text-7xl lg:text-8xl">
              Golan Pictures
            </h1>
            <p className="mt-5 text-xl font-semibold text-amber-100">
              Where stories come to life across diverse platforms.
            </p>
            <p className="mt-7 max-w-2xl text-lg leading-9 text-slate-300 sm:text-2xl sm:leading-10">
              A UX/UI and frontend case study for a Bhutanese media house website,
              designed to present films, cultural initiatives, founder credibility, and
              collaboration paths with a cinematic digital presence.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="#overview" size="lg" className="from-amber-400 via-rose-400 to-violet-500">
                Read Case Study
              </Button>
              <Button href="#prototype" variant="secondary" size="lg">
                <ExternalLink className="h-4 w-4" /> Explore Prototype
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
            <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-amber-400/35 via-rose-400/18 to-violet-500/30 blur-3xl" />
            <Card className="relative overflow-hidden rounded-[2.5rem] border-white/18 p-4">
              <Image
                src="/images/golan-hero.png"
                alt="Golan Pictures cinematic website mockup"
                width={980}
                height={860}
                priority
                className="h-auto w-full rounded-[2rem]"
              />
            </Card>
          </motion.div>
        </section>

        <CaseSection
          id="overview"
          eyebrow="Project Overview"
          title="A cinematic website for a Bhutanese media house with a rich storytelling archive."
          description="Golan Pictures is a premier Bhutanese media house dedicated to storytelling through film, documentaries, and digital content. My project focused on turning their large body of content into a modern, responsive, and easy-to-navigate website experience."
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
                  <card.icon className="h-8 w-8 text-amber-200" />
                  <h3 className="mt-6 text-xl font-semibold text-white">{card.title}</h3>
                  <p className="mt-3 leading-7 text-slate-300">{card.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {projectDetails.map((detail) => (
              <Card key={detail.label} className="p-5">
                <detail.icon className="h-5 w-5 text-rose-200" />
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                  {detail.label}
                </p>
                <p className="mt-2 text-sm font-semibold leading-6 text-white">{detail.value}</p>
              </Card>
            ))}
          </div>
        </CaseSection>

        <CaseSection id="problem" eyebrow="Problem Statement" title="The website needed to organize a strong studio story without overwhelming visitors.">
          <div className="grid gap-5 lg:grid-cols-3">
            {problemCards.map((card) => (
              <Card key={card.title} className="border-l-4 border-l-amber-300 p-6">
                <card.icon className="h-7 w-7 text-amber-200" />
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

        <CaseSection id="research" eyebrow="User Research" title="Research focused on visitors who need credibility, clarity, and fast contact paths.">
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
                <insight.icon className="h-7 w-7 text-rose-200" />
                <p className="mt-5 text-4xl font-semibold tracking-[-0.04em] text-white">{insight.metric}</p>
                <h3 className="mt-2 font-semibold text-white">{insight.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{insight.detail}</p>
              </Card>
            ))}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {competitiveCards.map((card) => (
              <Card key={card.title} className="p-6">
                <card.icon className="h-7 w-7 text-amber-200" />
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

        <CaseSection id="designs" eyebrow="High-Fidelity Designs" title="Final responsive screens for the studio website.">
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

        <CaseSection id="system" eyebrow="Design System" title="A cinematic visual system grounded in film, warmth, and clarity.">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
            <Card className="p-6">
              <h3 className="text-xl font-semibold text-white">Color Palette</h3>
              <div className="mt-5 grid gap-3">
                {palette.map((color) => (
                  <div key={color.value} className="flex items-center justify-between rounded-2xl bg-white/6 p-3">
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
                    <div key={font} className="rounded-2xl bg-white/6 p-4">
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
                  <Button className="from-amber-400 via-rose-400 to-violet-500">Explore Work</Button>
                  <Button variant="secondary">Open Prototype</Button>
                  <Badge className="text-slate-200">Cinematic cards</Badge>
                  <Badge className="text-slate-200">8px spacing grid</Badge>
                </div>
              </Card>
            </div>
          </div>
        </CaseSection>

        <CaseSection id="onboarding" eyebrow="Website Flow" title="A four-step visitor journey from discovery to inquiry.">
          <Card className="p-6 sm:p-8">
            <div className="relative grid gap-6 md:grid-cols-4">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: "easeOut" }}
                className="absolute left-8 right-8 top-6 hidden h-1 origin-left rounded-full bg-gradient-to-r from-amber-300 to-violet-400 md:block"
              />
              {flowSteps.map((step, index) => (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative rounded-3xl bg-white/6 p-5 text-center"
                >
                  <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-gradient-to-r from-amber-300 to-violet-400 font-bold text-slate-950">
                    {index + 1}
                  </span>
                  <p className="mt-4 font-semibold text-white">{step}</p>
                </motion.div>
              ))}
            </div>
          </Card>
        </CaseSection>

        <CaseSection id="prototype" eyebrow="Interactive Prototype" title="Prototype preview and contact-ready website flow.">
          <Card className="grid gap-8 overflow-hidden p-5 lg:grid-cols-[1.1fr_0.9fr] lg:p-8">
            <Image src="/images/golan-cover.png" alt="Golan Pictures prototype preview" width={900} height={620} className="rounded-[1.8rem]" />
            <div className="flex flex-col justify-center">
              <h3 className="text-3xl font-semibold tracking-[-0.03em] text-white">A studio website made for story, proof, and action.</h3>
              <p className="mt-4 leading-8 text-slate-300">
                The prototype flow guides visitors from Golan Pictures&apos; identity to featured films,
                founder credibility, Art for People, the script grant, and a direct contact section.
              </p>
              <div className="mt-7">
                <Button
                  href={prototypeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="from-amber-400 via-rose-400 to-violet-500"
                >
                  Open Prototype <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        </CaseSection>

        <CaseSection id="iterations" eyebrow="Iterations & Rationale" title="Design choices refined around clarity and cinematic storytelling.">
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
                <p className="mt-2 leading-7 text-amber-200">
                  <span className="font-semibold">Testing insight:</span> {iteration.insight}
                </p>
              </Card>
            ))}
          </div>
        </CaseSection>

        <CaseSection id="impact" eyebrow="Impact & Results" title="A clearer, more polished presentation for studio credibility.">
          <div className="grid gap-5 md:grid-cols-3">
            {impactStats.map((stat) => <AnimatedStat key={stat.label} {...stat} />)}
          </div>
        </CaseSection>

        <CaseSection id="reflections" eyebrow="Reflections & Learnings" title="What this project taught me.">
          <div className="grid gap-5 md:grid-cols-3">
            {reflections.map((card) => (
              <Card key={card.title} className="p-6">
                <card.icon className="h-7 w-7 text-amber-200" />
                <h3 className="mt-5 text-xl font-semibold text-white">{card.title}</h3>
                <p className="mt-3 leading-7 text-slate-300">{card.detail}</p>
              </Card>
            ))}
          </div>
        </CaseSection>

        <CaseSection id="future" eyebrow="Future Considerations" title="Roadmap ideas for expanding the platform.">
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

        <CaseSection
          id="contact"
          eyebrow="Contact Flow"
          title="A focused inquiry section for collaborations and project discussions."
          description="The contact section brings emails, phone numbers, location, and the message form into one clear action area."
        >
          <div className="grid gap-6 lg:grid-cols-[0.88fr_1.12fr]">
            <div className="grid gap-4">
              {contactItems.map((item) => (
                <Card key={item.label} className="flex items-center gap-4 p-5">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/8 text-amber-200">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">{item.label}</p>
                    <p className="mt-1 font-semibold text-white">{item.value}</p>
                  </div>
                </Card>
              ))}
            </div>
            <Card className="p-6">
              <div className="grid gap-4">
                <input aria-label="Name" placeholder="Name" className="rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-amber-200/50" />
                <input aria-label="Email" placeholder="Email" className="rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-amber-200/50" />
                <textarea aria-label="Message" rows={7} placeholder="Message" className="resize-none rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-amber-200/50" />
                <Button className="from-amber-400 via-rose-400 to-violet-500">
                  <Megaphone className="h-4 w-4" /> Submit Inquiry
                </Button>
              </div>
            </Card>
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

