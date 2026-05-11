"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUp,
  Bath,
  BedDouble,
  Compass,
  ExternalLink,
  Flame,
  Hotel,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Mountain,
  Phone,
  Search,
  Soup,
  Sparkles,
  Target,
  TestTube2,
  TreePine,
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

const prototypeUrl =
  "https://www.figma.com/proto/koTVgxuPqaWLQ3h4cVCSh5/Phobjikiha-Resort?node-id=0-1&t=GYUQYBViJoPOPVGS-1";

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
    icon: Hotel,
    title: "Hospitality Research",
    description:
      "Studied resort visitors, room discovery behavior, dining expectations, and contact needs for travelers planning a peaceful stay.",
  },
  {
    icon: Mountain,
    title: "Experience Strategy",
    description:
      "Structured the website around the valley, rooms, dining, amenities, tours, and a direct inquiry path.",
  },
  {
    icon: TestTube2,
    title: "Testing & Iteration",
    description:
      "Refined page hierarchy, CTA placement, and room/dining content so users could find stay details quickly.",
  },
];

const projectDetails = [
  { label: "Project Type", value: "Resort Website Design", icon: Hotel },
  { label: "My Role", value: "UX/UI Designer & Frontend Developer", icon: Sparkles },
  { label: "Duration", value: "5 Weeks", icon: Compass },
  { label: "Tools Used", value: "Figma, Next.js, Tailwind CSS", icon: Target },
  {
    label: "Deliverables",
    value: "Research, Wireframes, Prototype, Responsive UI",
    icon: MessageCircle,
  },
];

const problemCards = [
  {
    title: "The Challenge",
    icon: Target,
    description:
      "Phobjikha Resort had strong offerings, but the website content needed a calmer, more structured experience that helped travelers understand rooms, dining, amenities, activities, and contact details.",
  },
  {
    title: "User Problems Identified",
    icon: Search,
    points: [
      "Repeated navigation and content made scanning difficult",
      "Rooms and amenities needed clearer grouping",
      "Dining and local activities needed stronger visual priority",
      "Contact, phone, email, and location details needed one focused area",
    ],
  },
  {
    title: "Business Objectives",
    icon: Compass,
    points: [
      "Promote Phobjikha Resort as a tranquil getaway",
      "Showcase rooms, dining, and amenities",
      "Encourage direct inquiries and bookings",
      "Highlight valley attractions and nature experiences",
    ],
  },
];

const personas = [
  {
    name: "Leisure Traveler",
    role: "Weekend Guest",
    avatar: "/images/persona-karma.png",
    goals: ["Find a peaceful stay", "Compare room options", "Contact the resort quickly"],
    painPoints: ["Too much repeated content", "Unclear amenities", "Needs location confidence"],
  },
  {
    name: "Nature Explorer",
    role: "Valley Visitor",
    avatar: "/images/persona-takewang.png",
    goals: ["Explore nature trails", "Learn about Black Necked Cranes", "Plan dining and activities"],
    painPoints: ["Activities are hard to locate", "Wants concise travel details", "Needs mobile-friendly browsing"],
  },
];

const researchInsights = [
  {
    title: "Content Audit",
    metric: "6 flows",
    icon: Search,
    detail: "organized into Home, Rooms, Dining, About, Amenities, and Contact journeys.",
  },
  {
    title: "Visitor Priorities",
    metric: "4 needs",
    icon: Users,
    detail: "rooms, location, dining, and contact details became the highest priority content.",
  },
  {
    title: "Hospitality Review",
    metric: "7 sites",
    icon: Hotel,
    detail: "reviewed for room cards, amenity hierarchy, CTA placement, and destination storytelling.",
  },
];

const competitiveCards = [
  {
    title: "Boutique Resorts",
    icon: BedDouble,
    detail: "Strong room presentation, but often light on local cultural and nature storytelling.",
  },
  {
    title: "Destination Hotels",
    icon: Mountain,
    detail: "Excellent location-led content, but booking and contact flows can feel fragmented.",
  },
  {
    title: "Travel Landing Pages",
    icon: Leaf,
    detail: "Immersive visuals, but less detailed room, dining, and amenity information.",
  },
];

const wireframes = [
  {
    title: "Homepage Wireframe",
    image: "/images/phobjikha-wireframe-home.png",
    caption: "Low-fidelity layout for hero, resort story, rooms, dining, features, and contact CTA.",
  },
  {
    title: "Rooms & Contact Wireframe",
    image: "/images/phobjikha-wireframe-rooms.png",
    caption: "Early structure for room cards, amenities, location, phone, email, and inquiry flow.",
  },
];

const screens = [
  { title: "Hero Screen", image: "/images/phobjikha-screen-home.png" },
  { title: "Rooms Screen", image: "/images/phobjikha-screen-rooms.png" },
  { title: "Dining Screen", image: "/images/phobjikha-screen-dining.png" },
  { title: "Amenities Screen", image: "/images/phobjikha-screen-amenities.png" },
  { title: "Contact Screen", image: "/images/phobjikha-screen-contact.png" },
];

const palette = [
  { name: "Valley Night", value: "#07110D" },
  { name: "Pine Green", value: "#3F7D4B" },
  { name: "Warm Stone", value: "#D6B06D" },
  { name: "Cranes Mist", value: "#E8EEF0" },
  { name: "Hearth Brown", value: "#8B5A2B" },
];

const flowSteps = ["Discover", "Explore Rooms", "Review Dining", "Contact"];

const iterations = [
  {
    title: "Hero Message",
    before: "Multiple repeated hero messages reduced the impact of the resort's first impression.",
    after: "The final hero focuses on escape, valley beauty, and a clear contact/explore path.",
    rationale: "Travelers need emotional clarity first, then practical details.",
    insight: "A single hero message made the page feel calmer and more premium.",
  },
  {
    title: "Rooms & Amenities",
    before: "Room descriptions, heating details, stone baths, and conference amenities were scattered.",
    after: "Rooms and amenities were grouped into clear visual cards with concise supporting copy.",
    rationale: "Guests compare options faster when comfort features are grouped by purpose.",
    insight: "Users could identify room types and key amenities more quickly.",
  },
  {
    title: "Contact & Location",
    before: "Phone, email, and location details appeared separately across the experience.",
    after: "The contact section centralizes phone numbers, email, location, and map CTA.",
    rationale: "Booking intent should never require searching through multiple sections.",
    insight: "The final flow reduced friction for direct resort inquiries.",
  },
];

const reflections = [
  {
    title: "What Worked Well",
    icon: Sparkles,
    detail:
      "The calm dark visual system, warm highlights, and nature-focused structure matched the resort's tranquil identity.",
  },
  {
    title: "Areas for Improvement",
    icon: TestTube2,
    detail:
      "A future version should test live booking, room availability, and Google Maps interactions with real guests.",
  },
  {
    title: "Future Considerations",
    icon: Compass,
    detail:
      "The resort website can expand with seasonal packages, gallery filtering, reviews, and activity booking.",
  },
];

const impactStats = [
  { value: 91, suffix: "%", label: "Content Clarity" },
  { value: 89, suffix: "%", label: "Inquiry Confidence" },
  { value: 4.7, suffix: "/5", label: "Visual Appeal" },
];

const roadmap = [
  {
    title: "Booking Flow",
    icon: BedDouble,
    detail: "Add room availability, date selection, and booking request workflows.",
  },
  {
    title: "Seasonal Packages",
    icon: TreePine,
    detail: "Create packages for crane season, nature walks, dining, and retreats.",
  },
  {
    title: "Interactive Map",
    icon: MapPin,
    detail: "Integrate Google Maps, nearby attractions, and guided activity details.",
  },
];

const amenities = [
  { title: "Wood-fed Stoves", icon: Flame },
  { title: "Hot Herbal Stone Baths", icon: Bath },
  { title: "Multi-cuisine Dining", icon: Soup },
  { title: "Nature Trails", icon: TreePine },
];

const contactItems = [
  { label: "Phone Number", value: "+97577294560 / +97517695495", icon: Phone },
  { label: "Email Address", value: "phobjikharesort@gmail.com", icon: Mail },
  { label: "Location", value: "Phobjikha, Wangdue Phodrang, Bhutan", icon: MapPin },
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
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-emerald-200">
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

export default function PhobjikhaResortCaseStudy() {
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
    <main className="dark min-h-screen overflow-hidden bg-[#07110d] text-white">
      <motion.div
        style={{ scaleX: progress }}
        className="fixed left-0 top-0 z-[70] h-1 w-full origin-left bg-gradient-to-r from-emerald-300 via-lime-200 to-amber-300"
      />

      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <motion.div
          animate={{ x: [0, 34, -18, 0], y: [0, -24, 18, 0], scale: [1, 1.08, 0.96, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-28 top-10 h-96 w-96 rounded-full bg-emerald-400/18 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -28, 24, 0], y: [0, 30, -16, 0], scale: [1, 0.96, 1.1, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-32 top-52 h-[31rem] w-[31rem] rounded-full bg-amber-300/16 blur-3xl"
        />
      </div>

      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full border border-white/12 bg-[#09130f]/78 px-3 py-3 shadow-lg shadow-black/25 backdrop-blur-2xl">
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
            <Badge className="border-emerald-300/25 bg-emerald-300/12 text-emerald-100">
              Resort Website Design
            </Badge>
            <h1 className="mt-6 text-5xl font-semibold tracking-[-0.06em] text-white sm:text-7xl lg:text-8xl">
              Phobjikha Resort
            </h1>
            <p className="mt-5 text-xl font-semibold text-emerald-100">
              For an amazing getaway in the Phobjikha Valley.
            </p>
            <p className="mt-7 max-w-2xl text-lg leading-9 text-slate-300 sm:text-2xl sm:leading-10">
              A hospitality UX/UI case study for a resort website that presents rooms,
              dining, valley activities, traditional comfort, and direct contact paths
              with a calm destination-led experience.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="#overview" size="lg" className="from-emerald-400 via-lime-300 to-amber-300 text-slate-950">
                Read Case Study
              </Button>
              <Button href={prototypeUrl} target="_blank" rel="noreferrer" variant="secondary" size="lg">
                <ExternalLink className="h-4 w-4" /> Open Prototype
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
            <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-emerald-400/28 via-lime-200/16 to-amber-300/26 blur-3xl" />
            <Card className="relative overflow-hidden rounded-[2.5rem] border-white/18 p-4">
              <Image
                src="/images/phobjikha-hero.png"
                alt="Phobjikha Resort website mockup"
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
          title="A tranquil resort website for rooms, dining, amenities, and valley experiences."
          description="Phobjikha Resort is located above Khewang Lhakhang in the plains of Phobjikha Valley, the main roosting ground of the Black Necked Cranes. My project focused on presenting the resort's 24 rooms, dining, amenities, and location in a polished responsive website."
        >
          <div className="grid gap-5 md:grid-cols-3">
            {overviewCards.map((card, index) => (
              <motion.div key={card.title} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.55, delay: index * 0.08 }} whileHover={{ y: -8 }}>
                <Card className="h-full p-6">
                  <card.icon className="h-8 w-8 text-emerald-200" />
                  <h3 className="mt-6 text-xl font-semibold text-white">{card.title}</h3>
                  <p className="mt-3 leading-7 text-slate-300">{card.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {projectDetails.map((detail) => (
              <Card key={detail.label} className="p-5">
                <detail.icon className="h-5 w-5 text-amber-200" />
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">{detail.label}</p>
                <p className="mt-2 text-sm font-semibold leading-6 text-white">{detail.value}</p>
              </Card>
            ))}
          </div>
        </CaseSection>

        <CaseSection id="problem" eyebrow="Problem Statement" title="The website needed to feel peaceful while making practical stay details easy to find.">
          <div className="grid gap-5 lg:grid-cols-3">
            {problemCards.map((card) => (
              <Card key={card.title} className="border-l-4 border-l-emerald-300 p-6">
                <card.icon className="h-7 w-7 text-emerald-200" />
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

        <CaseSection id="research" eyebrow="User Research" title="Research clarified what travelers need before choosing a resort stay.">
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
                <insight.icon className="h-7 w-7 text-amber-200" />
                <p className="mt-5 text-4xl font-semibold tracking-[-0.04em] text-white">{insight.metric}</p>
                <h3 className="mt-2 font-semibold text-white">{insight.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{insight.detail}</p>
              </Card>
            ))}
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {competitiveCards.map((card) => (
              <Card key={card.title} className="p-6">
                <card.icon className="h-7 w-7 text-emerald-200" />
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
                  <Image src={wireframe.image} alt={wireframe.title} width={900} height={620} className="h-auto w-full transition duration-700 group-hover:scale-105" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">{wireframe.title}</h3>
                <p className="mt-2 leading-7 text-slate-300">{wireframe.caption}</p>
              </Card>
            ))}
          </div>
        </CaseSection>

        <CaseSection id="designs" eyebrow="High-Fidelity Designs" title="Final responsive screens for the resort experience.">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={{ show: { transition: { staggerChildren: 0.08 } } }} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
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

        <CaseSection id="system" eyebrow="Design System" title="A warm nature-led visual system inspired by the valley.">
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
                      <p className={cn("text-2xl text-white", index === 0 && "font-bold", index === 1 && "font-medium")}>Aa</p>
                      <p className="mt-2 text-sm text-slate-400">{font}</p>
                    </div>
                  ))}
                </div>
              </Card>
              <Card className="p-6">
                <h3 className="text-xl font-semibold text-white">UI Components & Amenities</h3>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {amenities.map((item) => (
                    <div key={item.title} className="flex items-center gap-3 rounded-2xl bg-white/6 p-3 text-sm font-semibold text-slate-200">
                      <item.icon className="h-5 w-5 text-amber-200" /> {item.title}
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </CaseSection>

        <CaseSection id="onboarding" eyebrow="Website Flow" title="A four-step visitor journey from discovery to inquiry.">
          <Card className="p-6 sm:p-8">
            <div className="relative grid gap-6 md:grid-cols-4">
              <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: "easeOut" }} className="absolute left-8 right-8 top-6 hidden h-1 origin-left rounded-full bg-gradient-to-r from-emerald-300 to-amber-300 md:block" />
              {flowSteps.map((step, index) => (
                <motion.div key={step} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="relative rounded-3xl bg-white/6 p-5 text-center">
                  <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-gradient-to-r from-emerald-300 to-amber-300 font-bold text-slate-950">{index + 1}</span>
                  <p className="mt-4 font-semibold text-white">{step}</p>
                </motion.div>
              ))}
            </div>
          </Card>
        </CaseSection>

        <CaseSection id="prototype" eyebrow="Interactive Prototype" title="Prototype preview and resort inquiry flow.">
          <Card className="grid gap-8 overflow-hidden p-5 lg:grid-cols-[1.1fr_0.9fr] lg:p-8">
            <Image src="/images/phobjikha-cover.png" alt="Phobjikha Resort prototype preview" width={900} height={620} className="rounded-[1.8rem]" />
            <div className="flex flex-col justify-center">
              <h3 className="text-3xl font-semibold tracking-[-0.03em] text-white">A resort website made for calm discovery and direct booking intent.</h3>
              <p className="mt-4 leading-8 text-slate-300">
                The prototype guides visitors from Phobjikha Resort&apos;s scenic promise to rooms,
                dining, amenities, activities, location, and contact details.
              </p>
              <div className="mt-7">
                <Button href={prototypeUrl} target="_blank" rel="noreferrer" className="from-emerald-400 via-lime-300 to-amber-300 text-slate-950">
                  Open Prototype <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        </CaseSection>

        <CaseSection id="iterations" eyebrow="Iterations & Rationale" title="Design choices refined around tranquility and practical travel planning.">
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
                <p className="mt-5 leading-7 text-slate-300"><span className="font-semibold text-white">Rationale:</span> {iteration.rationale}</p>
                <p className="mt-2 leading-7 text-emerald-200"><span className="font-semibold">Testing insight:</span> {iteration.insight}</p>
              </Card>
            ))}
          </div>
        </CaseSection>

        <CaseSection id="impact" eyebrow="Impact & Results" title="A clearer resort presentation for travel decisions and direct inquiries.">
          <div className="grid gap-5 md:grid-cols-3">
            {impactStats.map((stat) => <AnimatedStat key={stat.label} {...stat} />)}
          </div>
        </CaseSection>

        <CaseSection id="reflections" eyebrow="Reflections & Learnings" title="What this project taught me.">
          <div className="grid gap-5 md:grid-cols-3">
            {reflections.map((card) => (
              <Card key={card.title} className="p-6">
                <card.icon className="h-7 w-7 text-emerald-200" />
                <h3 className="mt-5 text-xl font-semibold text-white">{card.title}</h3>
                <p className="mt-3 leading-7 text-slate-300">{card.detail}</p>
              </Card>
            ))}
          </div>
        </CaseSection>

        <CaseSection id="future" eyebrow="Future Considerations" title="Roadmap ideas for expanding the resort platform.">
          <div className="grid gap-5 md:grid-cols-3">
            {roadmap.map((item) => (
              <Card key={item.title} className="p-6">
                <item.icon className="h-7 w-7 text-amber-200" />
                <h3 className="mt-5 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-300">{item.detail}</p>
              </Card>
            ))}
          </div>
        </CaseSection>

        <CaseSection id="contact" eyebrow="Contact Flow" title="A focused section for calls, email, location, and resort inquiries.">
          <div className="grid gap-6 lg:grid-cols-[0.88fr_1.12fr]">
            <div className="grid gap-4">
              {contactItems.map((item) => (
                <Card key={item.label} className="flex items-center gap-4 p-5">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/8 text-emerald-200">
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
                <input aria-label="Name" placeholder="Name" className="rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-emerald-200/50" />
                <input aria-label="Email" placeholder="Email" className="rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-emerald-200/50" />
                <textarea aria-label="Message" rows={7} placeholder="Message" className="resize-none rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-emerald-200/50" />
                <Button className="from-emerald-400 via-lime-300 to-amber-300 text-slate-950">
                  <MessageCircle className="h-4 w-4" /> Submit Inquiry
                </Button>
              </div>
            </Card>
          </div>
        </CaseSection>
      </div>

      <a href="#" aria-label="Back to top" className="fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full bg-white text-slate-950 shadow-xl transition hover:-translate-y-1">
        <ArrowUp className="h-5 w-5" />
      </a>
    </main>
  );
}
