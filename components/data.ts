import {
  FaCode,
  FaCss3Alt,
  FaEnvelope,
  FaFigma,
  FaGithub,
  FaGitAlt,
  FaHtml5,
  FaLinkedin,
  FaNodeJs,
  FaReact,
} from "react-icons/fa";
import {
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { TbBrandFramerMotion, TbChartArcs3, TbCubePlus } from "react-icons/tb";

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/tandinpemagyalmo/", icon: FaLinkedin },
  { label: "GitHub", href: "https://github.com/lilygyels", icon: FaGithub },
  { label: "Email", href: "mailto:tandinpemagyalmo@gmail.com", icon: FaEnvelope },
];

export const roles = [
  "Frontend Developer",
  "Full Stack Engineer",
  "Blockchain Builder",
  "UI/UX Designer",
];

export const skills = [
  { name: "HTML", level: 96, icon: FaHtml5 },
  { name: "CSS", level: 94, icon: FaCss3Alt },
  { name: "JavaScript", level: 92, icon: SiJavascript },
  { name: "TypeScript", level: 88, icon: SiTypescript },
  { name: "React", level: 93, icon: FaReact },
  { name: "Next.js", level: 90, icon: SiNextdotjs },
  { name: "Tailwind CSS", level: 95, icon: SiTailwindcss },
  { name: "Node.js", level: 84, icon: FaNodeJs },
  { name: "MongoDB", level: 80, icon: SiMongodb },
  { name: "Git", level: 88, icon: FaGitAlt },
  { name: "GitHub", level: 90, icon: FaGithub },
  { name: "Figma", level: 86, icon: FaFigma },
];

export const projects = [
  {
    title: "Golan Pictures",
    subtitle: "Bhutanese Media House & Film Portfolio",
    category: "UI/UX",
    displayCategory: "Media Website Design",
    description:
      "A cinematic portfolio and storytelling platform for a Bhutanese media house dedicated to films, documentaries, and cultural content.",
    image: "/images/golan-cover.png",
    stack: ["Next.js", "UX Research", "Content Strategy", "Visual Design"],
    github: "",
    live: "https://www.figma.com/proto/VFXp5mjroQw0EicJRka2x4/Golan-Pictures?node-id=0-1&t=CXjdZi3PA1oYvQjh-1",
    caseStudy: "/case-studies/golan-pictures",
    prototypeLabel: "Interactive Prototype",
    wireframes: "/case-studies/golan-pictures#wireframes",
    wireframesLabel: "View Wireframes",
    documentation: [
      "Brand Story",
      "Information Architecture",
      "Featured Films",
      "Founder Profile",
      "Art for People",
      "Grant Initiative",
    ],
    features: [
      "Cinematic project showcase",
      "Founder and mission storytelling",
      "Contact and inquiry flow",
      "Initiative and grant pages",
    ],
  },
  {
    title: "Phobjikha Resort",
    subtitle: "Hospitality Website & Booking Experience",
    category: "UI/UX",
    displayCategory: "Resort Website Design",
    description:
      "A tranquil hospitality website for showcasing rooms, dining, amenities, nature activities, and contact paths for Phobjikha Resort.",
    image: "/images/phobjikha-cover.png",
    stack: ["Figma", "UX Research", "Hospitality UI", "Responsive Design"],
    github: "",
    live: "https://www.figma.com/proto/koTVgxuPqaWLQ3h4cVCSh5/Phobjikiha-Resort?node-id=0-1&t=GYUQYBViJoPOPVGS-1",
    caseStudy: "/case-studies/phobjikha-resort",
    prototypeLabel: "Interactive Prototype",
    wireframes: "/case-studies/phobjikha-resort#wireframes",
    wireframesLabel: "View Wireframes",
    documentation: [
      "Problem Statement",
      "User Research",
      "Wireframes",
      "High-Fidelity Designs",
      "Prototype",
      "Iterations & Testing",
    ],
    features: [
      "Rooms and amenities showcase",
      "Dining and cuisine presentation",
      "Nature activities and attractions",
      "Contact and location flow",
    ],
  },
];

export const experienceSections = [
  {
    title: "Work & Internship Experience",
    items: [
      {
        date: "Jan 2024 - Jan 2025",
        role: "Marketing Manager & UI/UX Designer",
        organization: "Zero Pixel (Startup), Thimphu",
        bullets: [
          "Managed social media platforms by creating and updating content to improve brand visibility and engagement.",
          "Designed user interfaces and experiences using Figma and Canva, focusing on usability and user-centered design.",
          "Contributed to marketing strategies and digital presence in a fast-paced startup environment.",
        ],
      },
      {
        date: "Nov 2023 - Dec 2023",
        role: "IT Audit Intern",
        organization: "Royal Audit Authority, Bhutan",
        bullets: [
          "Gained practical exposure to IT audit processes, including reviewing systems for security, compliance, and efficiency.",
          "Assisted in evaluating information systems and understanding risk management practices in real-world audit environments.",
        ],
      },
    ],
  },
  {
    title: "Leadership Experience",
    items: [
      {
        date: "Feb 2024 - Nov 2024",
        role: "Vice President | Integrity Club",
        organization: "Gyalpozhing College of Information Technology (GCIT)",
        bullets: [
          "Led and coordinated club activities for over 60 members, promoting integrity, ethical practices, and awareness of academic honesty on campus.",
          "Mentored junior club members, delegated tasks effectively, and fostered teamwork and leadership skills among the team.",
        ],
      },
      {
        date: "Feb 2023 - Jun 2023",
        role: "Team Lead PRJ101 - TaxiCo (First-Year Project)",
        organization: "Gyalpozhing College of Information Technology (GCIT)",
        bullets: [
          "Led a team to develop TaxiCo, a web-based taxi booking platform, managing project planning, task allocation, and collaboration.",
          "Designed and implemented the user-facing interface, including wireframes, user flows, and responsive pages.",
          "Coordinated feature integration for user registration, ride booking, driver details, and booking tracking.",
        ],
      },
    ],
  },
  {
    title: "Volunteer Experience",
    items: [
      {
        date: "March 3, 2026",
        role: "Volunteer | Touching The Earth x World Food Forum Bhutan Chapter",
        organization: "Thimphu, Bhutan",
        bullets: [
          "Participated in an environmental cleanup initiative, collecting litter along streams and forest areas.",
          "Engaged in mindfulness activities and discussions on Buddhism, culture, and Dharma.",
          "Collaborated with 50+ volunteers in a community-driven effort combining action, education, and social engagement.",
        ],
      },
    ],
  },
  {
    title: "Education",
    items: [
      {
        date: "Aug 2022 - June 2026",
        role: "BSc in Computer Science (Blockchain Specialization)",
        organization: "Gyalpozhing College of Information Technology",
        bullets: [
          "Major courses: Developing Decentralised App (CSB203), Programming for Blockchain Enterprise System (CSB302), Tech Venture and Acceleration (ELE302).",
        ],
      },
      {
        date: "Feb 2020 - Feb 2022",
        role: "Higher Secondary Education (Class XI and XII)",
        organization: "Ugyen Academy, Punakha",
        bullets: [],
      },
    ],
  },
  {
    title: "Certifications",
    items: [
      {
        date: "Feb 2026",
        role: "Google Analytics Certification",
        organization: "Issued by: Google",
        bullets: ["Demonstrated proficiency in web analytics, data tracking, reporting, and performance optimization."],
      },
      {
        date: "Feb 2026",
        role: "Foundations of User Experience (UX) Design",
        organization: "Issued by: Google (Coursera)",
        bullets: ["Learned core UX principles, user-centered design processes, and accessibility-focused design practices."],
      },
      {
        date: "Mar 2026",
        role: "Start the UX Design Process: Empathize, Define, and Ideate",
        organization: "Issued by: Google (Coursera)",
        bullets: ["Applied UX research methods, user personas, and ideation techniques to solve real-world design problems."],
      },
      {
        date: "Mar 2026",
        role: "Build Wireframes and Low-Fidelity Prototypes",
        organization: "Issued by: Google (Coursera)",
        bullets: ["Developed skills in wireframing, prototyping, and iterative design for effective user experience solutions."],
      },
      {
        date: "Oct 2024",
        role: "AWS Academy Graduate - Cloud Foundations",
        organization: "Issued by: AWS Academy",
        bullets: ["Completed 20 hours of training covering cloud fundamentals, AWS services, security, architecture, and pricing models."],
      },
      {
        date: "Mar 2024",
        role: "Introduction to Relational Databases and SQL",
        organization: "Issued by: Coursera Project Network",
        bullets: ["Learned database fundamentals, SQL queries, and data management techniques."],
      },
    ],
  },
  {
    title: "Achievements",
    items: [
      {
        date: "2025",
        role: "Winner - 72-Hour Hackathon",
        organization: "GCIT x GovTech x UNDP Bhutan",
        bullets: [
          "Led/participated in Team Zero Pixel to win a national-level hackathon with a Legal Aid Data Management System.",
          "Collaborated under time constraints to design and prototype a tech-driven solution with real-world social impact.",
        ],
      },
      {
        date: "Dec 2022",
        role: "Industry Award Winner - GCIT Hack! 2022",
        organization: "TashiCell x GCIT",
        bullets: [
          "Awarded Industry Award for outstanding innovation and technical solution.",
          "Recognized for creativity, problem-solving, and delivering a high-impact solution in a competitive hackathon environment.",
        ],
      },
    ],
  },
  {
    title: "Competitions & Participations",
    items: [
      {
        date: "Sept - Oct 2025",
        role: "Participant - Sui Developer Workshop",
        organization: "Gyalpozhing College of Information Technology",
        bullets: [
          "Participated in a hands-on blockchain development workshop and gained practical exposure to building on the Sui network.",
        ],
      },
      {
        date: "September 2025",
        role: "Participant - Edge City Bhutan: Ideas Exchange",
        organization: "Thimphu, Bhutan",
        bullets: [
          "Attended lightning talks and roundtable discussions with global and local leaders on AI, blockchain, design, and innovation.",
          "Engaged with international builders, founders, and investors to expand professional knowledge and industry connections.",
        ],
      },
      {
        date: "April 2026",
        role: "Participant - Women's Hackathon 2026",
        organization: "Thimphu, Bhutan",
        bullets: [
          "Participated in a national-level Women’s Hackathon 2026 by MoICE and UNDP Bhutan.",
          "Applied design thinking, Lean Model Canvas, and pitching skills while working with mentors on after-school childcare solutions.",
        ],
      },
    ],
  },
];

export const services = [
  {
    title: "Frontend Development",
    icon: FaCode,
    description:
      "Pixel-polished interfaces with React, Next.js, animation systems, and fast Core Web Vitals.",
  },
  {
    title: "Full Stack Development",
    icon: TbChartArcs3,
    description:
      "Reliable web apps with authentication, databases, APIs, dashboards, and deployment workflows.",
  },
  {
    title: "Blockchain Development",
    icon: TbCubePlus,
    description:
      "Wallet-connected experiences, transaction flows, smart contract interfaces, and Web3 UX.",
  },
  {
    title: "UI/UX Design",
    icon: TbBrandFramerMotion,
    description:
      "Modern product design, wireframes, prototypes, design systems, and usability-minded flows.",
  },
];

