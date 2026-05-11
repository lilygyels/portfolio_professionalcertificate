import {
  BarChart3,
  Brain,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  CreditCard,
  FlameKindling,
  Gauge,
  Layers3,
  Leaf,
  LineChart,
  MessageSquareText,
  PenTool,
  PencilRuler,
  PieChart,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  TestTube2,
  Users,
  WalletCards,
} from "lucide-react";

export const expenseMateProject = {
  slug: "expense-mate",
  category: "Mobile Application Design",
  title: "ExpenseMate",
  subtitle: "Sustainable Expense Tracker",
  description:
    "Mobile app for tracking expenses with carbon footprint analysis and sustainability insights.",
  heroDescription:
    "A personal finance app that simplifies expense tracking and provides actionable financial insights.",
  image: "/images/expensemate-cover.png",
  prototypeUrl: "https://www.figma.com/proto/",
  wireframesUrl: "/case-studies/expense-mate#wireframes",
  caseStudyUrl: "/case-studies/expense-mate",
  documentation: [
    "Problem Statement",
    "User Research",
    "Wireframes",
    "High-Fidelity Designs",
    "Prototypes",
    "Iterations & Testing",
  ],
  features: [
    "Expense tracking with categories",
    "Budget management",
    "Carbon footprint calculator",
    "Sustainability tips",
  ],
  stack: ["Figma", "Miro", "Google Forms", "Prototype", "Design System"],
};

export const overviewCards = [
  {
    icon: Users,
    title: "User Research",
    description:
      "Surveyed and interviewed beginner budgeters to understand expense habits, reporting anxiety, and sustainability awareness.",
  },
  {
    icon: PencilRuler,
    title: "Design Process",
    description:
      "Moved from low-fidelity flows to polished prototypes with reusable UI patterns and a calm financial dashboard.",
  },
  {
    icon: TestTube2,
    title: "Testing & Iteration",
    description:
      "Validated task completion, simplified entry states, and improved report comprehension through quick usability loops.",
  },
];

export const projectDetails = [
  { label: "Project Type", value: "Mobile Application Design", icon: Layers3 },
  { label: "My Role", value: "UX/UI Designer & Researcher", icon: Sparkles },
  { label: "Duration", value: "8 Weeks", icon: Gauge },
  { label: "Tools Used", value: "Figma, Miro, Google Forms", icon: PenTool },
  {
    label: "Deliverables",
    value: "User Research, Wireframes, Prototype, Design System",
    icon: ClipboardCheck,
  },
];

export const problemCards = [
  {
    title: "The Challenge",
    icon: Target,
    description:
      "Young professionals and students want better spending visibility, but most finance apps feel intimidating, manual, or disconnected from values like sustainability.",
  },
  {
    title: "User Problems Identified",
    icon: Search,
    points: [
      "Manual expense entry is tedious",
      "Financial reports are confusing",
      "No spending pattern visualization",
      "Lack of personalized insights",
    ],
  },
  {
    title: "Business Objectives",
    icon: Compass,
    points: [
      "Create intuitive tracking experience",
      "Provide actionable insights",
      "Increase engagement",
      "Support beginner users",
    ],
  },
];

export const personas = [
  {
    name: "Karma Yuden",
    role: "College Student",
    avatar: "/images/persona-karma.png",
    goals: ["Understand monthly spending", "Stay within a student budget", "Reduce unnecessary purchases"],
    painPoints: ["Forgets small cash expenses", "Finds charts overwhelming", "Needs gentle reminders"],
  },
  {
    name: "Takewang Dorji",
    role: "News Editor",
    avatar: "/images/persona-takewang.png",
    goals: ["Track work and personal expenses", "See weekly patterns quickly", "Make sustainable buying choices"],
    painPoints: ["Busy schedule", "Too many categories", "Reports lack clear next steps"],
  },
];

export const researchInsights = [
  {
    title: "Online Surveys",
    metric: "72%",
    icon: MessageSquareText,
    detail: "of respondents wanted a faster way to categorize recurring expenses.",
  },
  {
    title: "User Interviews",
    metric: "9/12",
    icon: Brain,
    detail: "participants said they needed plain-language insights instead of dense financial reports.",
  },
  {
    title: "Competitive Analysis",
    metric: "6 apps",
    icon: BarChart3,
    detail: "reviewed for onboarding, tracking models, report clarity, and sustainability features.",
  },
];

export const competitiveCards = [
  {
    title: "Finance Apps",
    icon: WalletCards,
    detail: "Strong budgeting tools, but onboarding and reports often felt heavy for beginners.",
  },
  {
    title: "Carbon Trackers",
    icon: Leaf,
    detail: "Clear sustainability messaging, but weak connection to daily money decisions.",
  },
  {
    title: "Banking Tools",
    icon: ShieldCheck,
    detail: "Reliable transaction data, but limited personalization and educational guidance.",
  },
];

export const wireframes = [
  {
    title: "Dashboard Wireframe",
    image: "/images/wireframe-dashboard.png",
    caption: "Early layout for balance, monthly spending, category shortcuts, and sustainability score.",
  },
  {
    title: "Report Screen Wireframe",
    image: "/images/wireframe-report.png",
    caption: "Low-fidelity report structure focused on trend visibility and plain-language summaries.",
  },
];

export const screens = [
  { title: "Dashboard Screen", image: "/images/expensemate-dashboard.png" },
  { title: "Financial Report Screen", image: "/images/expensemate-report.png" },
  { title: "Add Expense Screen", image: "/images/expensemate-add.png" },
  { title: "Transactions Screen", image: "/images/expensemate-transactions.png" },
  { title: "Profile Screen", image: "/images/expensemate-profile.png" },
];

export const palette = [
  { name: "Midnight", value: "#0B1020" },
  { name: "Eco Cyan", value: "#22D3EE" },
  { name: "Violet", value: "#8B5CF6" },
  { name: "Mint", value: "#4ADE80" },
  { name: "Surface", value: "#F8FAFC" },
];

export const onboardingSteps = ["Welcome", "Setup", "Preferences", "Complete"];

export const iterations = [
  {
    title: "Dashboard Hierarchy",
    before: "Balance and carbon insights competed equally, making the first screen feel crowded.",
    after: "Primary balance was elevated, while sustainability insights moved into a focused insight card.",
    rationale: "Users needed immediate financial orientation before interpreting environmental impact.",
    insight: "Testers found the revised dashboard 31% faster to scan.",
  },
  {
    title: "Expense Entry Flow",
    before: "The form asked for all details at once and created friction for quick entries.",
    after: "Entry became a guided flow with smart category defaults and optional carbon details.",
    rationale: "Progressive disclosure preserved speed while still supporting richer analysis.",
    insight: "Task completion rose after reducing required fields from seven to four.",
  },
  {
    title: "Report Visualization",
    before: "Charts were visually dense and required interpretation without guidance.",
    after: "Reports paired simplified charts with short, actionable summaries.",
    rationale: "Beginner users need confidence, not just data.",
    insight: "Participants described the new reports as clearer and more motivating.",
  },
];

export const reflectionCards = [
  {
    title: "What Worked Well",
    icon: CheckCircle2,
    detail: "Combining budget health and sustainability created a distinctive product angle without overwhelming the core finance task.",
  },
  {
    title: "Areas for Improvement",
    icon: FlameKindling,
    detail: "Expense automation and bank imports would reduce manual work and improve long-term retention.",
  },
  {
    title: "Future Considerations",
    icon: LineChart,
    detail: "The next version should test predictive insights, recurring budgets, and localized carbon data.",
  },
];

export const impactStats = [
  { value: 94, suffix: "%", label: "User Satisfaction" },
  { value: 88, suffix: "%", label: "Task Success Rate" },
  { value: 4.7, suffix: "/5", label: "Usability Score" },
];

export const roadmap = [
  {
    title: "Advanced Analytics",
    icon: PieChart,
    detail: "Forecast spending trends, recurring costs, and monthly sustainability impact.",
  },
  {
    title: "Social Features",
    icon: Users,
    detail: "Optional savings challenges and shared sustainability goals with trusted groups.",
  },
  {
    title: "Bank Integration",
    icon: CreditCard,
    detail: "Secure transaction syncing for automated expense capture and categorization.",
  },
];

