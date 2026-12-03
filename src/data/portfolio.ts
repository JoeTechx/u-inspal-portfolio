export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  context?: string;
  period: string;
  highlights: string[];
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  period: string;
  category: "Full-Stack" | "3D & Motion" | "Frontend";
  featured?: boolean;
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
}

export interface SkillGroup {
  index: string;
  title: string;
  subtitle: string;
  proficiency: number;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

export const PROFILE = {
  monogram: "OJ",
  name: "Olanrewaju Joseph Oyinloye",
  shortName: "Oyinloye Joseph",
  role: "Frontend & Full-Stack Developer",
  location: "Lagos, Nigeria",
  experienceYears: "4+ Years",
  languages: "English (Fluent)",
  summary:
    "Results-driven Frontend & Full-Stack Developer with 4+ years of hands-on experience building responsive web, interactive 3D, mobile, and full-stack applications using React, Next.js, TypeScript, React Native (Expo), Tailwind CSS, Node.js, NestJS, and PostgreSQL/Supabase.",
  extendedSummary:
    "Skilled in RESTful and real-time WebSocket APIs, client-side encryption, web performance optimization, and shipping scalable digital products with clients and engineering teams.",
  phone: "+234-8118276455",
  phoneHref: "tel:+2348118276455",
  email: "oyinjoe23@gmail.com",
  emailHref: "mailto:oyinjoe23@gmail.com",
  github: "https://github.com/JoeTechx",
  githubRepos: "https://github.com/JoeTechx?tab=repositories",
  linkedin: "https://www.linkedin.com/in/oyinloye-joseph-b79820239/",
  creativeMediaUrl:
    "https://drive.google.com/drive/folders/11TgAuI7tL03LBHv9_IBgzi_fxAoj4weh?usp=sharing",
  education: {
    institution: "University of Ilorin",
    degree: "B.Sc. Computer Science & Education",
    location: "Ilorin, Kwara State, Nigeria",
    period: "2022 – Aug 2026 (Graduated)",
  },
} as const;

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Certificate of Registration",
    issuer: "Teachers Registration Council of Nigeria (TRCN)",
    date: "Jul 2026",
  },
  {
    title: "Building Earning Power",
    issuer: "Otega Oluwaseun Consulting & RESECO Africa",
    date: "Sep 2025",
  },
  {
    title: "Frontend Development",
    issuer: "Zuri & I4G",
    date: "2022",
  },
];

export const MARQUEE_TECH: string[] = [
  "Next.js",
  "React 19",
  "TypeScript",
  "Three.js",
  "React Three Fiber",
  "Tailwind CSS",
  "Framer Motion",
  "Lenis",
  "React Native",
  "Expo",
  "Node.js",
  "NestJS",
  "PostgreSQL",
  "Supabase",
  "Redis",
  "Socket.IO",
  "Ethers.js",
  "Docker",
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: "01",
    title: "Frontend, 3D & Mobile",
    subtitle: "Interfaces, WebGL scenes & cross-platform apps",
    proficiency: 95,
    items: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Three.js / R3F",
      "React Native",
      "Expo",
      "Tailwind CSS",
      "Framer Motion",
      "Lenis",
      "shadcn/ui",
      "Chakra UI",
      "Recharts",
      "Chart.js",
    ],
  },
  {
    index: "02",
    title: "State, Forms & Real-Time",
    subtitle: "Client architecture, validation & live transport",
    proficiency: 90,
    items: [
      "Zustand",
      "React Context",
      "React Hook Form",
      "Zod",
      "RESTful APIs",
      "WebSockets",
      "Socket.IO",
      "Web Push",
    ],
  },
  {
    index: "03",
    title: "Backend, Databases & Cloud",
    subtitle: "Scalable APIs, data persistence & deployment",
    proficiency: 86,
    items: [
      "Node.js",
      "Express",
      "NestJS",
      "PostgreSQL",
      "Supabase",
      "Firebase",
      "Redis",
      "Cloudinary",
      "Docker",
      "Vercel",
      "Netlify",
    ],
  },
  {
    index: "04",
    title: "Web3 & Cryptography",
    subtitle: "Client-side encryption & decentralized auth",
    proficiency: 82,
    items: [
      "Web3.js",
      "Ethers.js",
      "BIP39",
      "Decentralized Identifiers (DIDs)",
      "Zero-Knowledge Proofs (snarkjs)",
      "End-to-End Encryption (E2EE)",
    ],
  },
  {
    index: "05",
    title: "Engineering & Practices",
    subtitle: "Collaboration, delivery & performance standards",
    proficiency: 92,
    items: [
      "Git & GitHub",
      "Responsive & Mobile-First Design",
      "Web Performance Optimization",
      "Agile",
      "Component-Based Architecture",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "deila",
    role: "Contract Frontend Developer",
    company: "DEILA (DASAYO Academy)",
    period: "Nov 2026",
    highlights: [
      "Architected the official web platform for DEILA using Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4.",
      "Engineered an interactive 3D extruded emblem and particle scene with Three.js (@react-three/fiber, @react-three/drei) featuring scroll-driven camera poses and a synchronized preloader.",
      "Implemented Framer Motion choreography, a multi-theme switcher, a dedicated founder page, and Open Graph/Twitter SEO metadata.",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Three.js", "Framer Motion", "Tailwind CSS v4"],
  },
  {
    id: "literacy-app",
    role: "Contract Full-Stack & Mobile Developer",
    company: "Literacy App",
    context: "Client Project",
    period: "Jul 2026 – Aug 2026",
    highlights: [
      "Built a 3-tier early literacy ecosystem: React Native (Expo) student mobile app, Next.js 16 teacher/admin dashboard, and NestJS 11 REST API.",
      "Developed 6 interactive learning modules (phonics, letter tracing, word-image match, puzzles, read-along stories, colors) with expo-speech TTS and Android APK packaging.",
      "Implemented the teacher/admin portal with Recharts analytics, student progress tracking, content moderation, and user management via Zustand.",
      "Engineered NestJS backend services with JWT/Passport auth, role-based access control, Firebase Admin, Cloudinary uploads, and Brevo email delivery.",
    ],
    stack: ["React Native", "Expo", "Next.js 16", "NestJS 11", "Zustand", "Recharts", "Firebase"],
    githubUrl: "https://github.com/JoeTechx/Literacy_App",
    liveUrl: "https://literacyapp.vercel.app/",
  },
  {
    id: "ventsafe",
    role: "Lead Full-Stack Developer",
    company: "VentSafe",
    context: "University Capstone Project",
    period: "Mar 2026 – Aug 2026",
    highlights: [
      "Built an anonymous mental health and peer support platform for Nigerian university students using Next.js 16, TypeScript, Tailwind CSS v4, Express, PostgreSQL, and Redis.",
      "Implemented cryptographic anonymous onboarding (12-word BIP39 seed phrases, key-pair auth) and client-side E2EE (node-forge, crypto-js, ethers) for private counseling.",
      "Engineered real-time 1-on-1 counselor and sanctuary chat via Socket.IO with a Redis adapter, alongside a VentSpace peer feed, mood charts, panic button, and admin moderation.",
      "Containerized backend services with Docker and integrated Firebase Cloud Messaging (FCM) push notifications and snarkjs verification.",
    ],
    stack: ["Next.js 16", "Express", "PostgreSQL", "Redis", "Socket.IO", "E2EE", "Docker"],
    liveUrl: "https://ventsafe.vercel.app/",
  },
  {
    id: "agrictech",
    role: "Frontend Developer",
    company: "AgricTech",
    context: "Contract Project",
    period: "Mar 2025 – 2025",
    highlights: [
      "Built responsive multi-role AgricTech web platforms supporting 4 user workflows (Agent, Buyer, Transporter, Admin) using Next.js, TypeScript, and Tailwind CSS.",
      "Engineered dynamic bid-item rendering and a modal-based checkout flow to streamline agricultural marketplace transactions.",
      "Integrated RESTful APIs for live inventory and order updates and implemented Framer Motion transitions across key user journeys.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "RESTful APIs", "Framer Motion"],
  },
  {
    id: "diboruwa",
    role: "Frontend Developer",
    company: "Diboruwa",
    context: "Contract Project",
    period: "Aug 2024 – Feb 2025",
    highlights: [
      "Developed responsive SaaS web interfaces across 5 on-demand service verticals (Food Delivery, Laundry, Cleaning, Groceries, Moving) using Next.js, TypeScript, and Tailwind CSS.",
      "Integrated RESTful APIs for real-time order tracking and crafted interactive UI motion using Framer Motion and Lottie-React.",
      "Collaborated via Git feature-branch workflows to deliver reusable, maintainable components across product lines.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Lottie-React"],
  },
  {
    id: "ejournal-unilorin",
    role: "Frontend Developer",
    company: "E-Journal Platform, University of Ilorin",
    period: "Aug 2023 – Sep 2023",
    highlights: [
      "Designed and implemented an accessible E-Journal web interface enabling university lecturers to create, edit, and publish academic journals and books.",
      "Built responsive desktop and mobile layouts with Tailwind CSS, dynamic creation forms, editing tools, and readable academic typography.",
      "Collaborated with university stakeholders to refine UI mockups and align the platform with institutional branding guidelines.",
    ],
    stack: ["React", "Tailwind CSS", "Responsive UI", "Academic Publishing"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "ventsafe",
    index: "01",
    title: "VentSafe",
    subtitle: "Anonymous Mental Health & Peer Support Platform",
    period: "Mar 2026 – Aug 2026",
    category: "Full-Stack",
    featured: true,
    description:
      "An anonymous mental health and peer support platform built for Nigerian university students featuring cryptographic onboarding, client-side end-to-end encrypted counseling, real-time Socket.IO chat, and a moderated peer community.",
    highlights: [
      "12-word BIP39 seed phrase onboarding & key-pair authentication",
      "Client-side E2EE counseling via node-forge, crypto-js & ethers",
      "Real-time 1-on-1 counselor & sanctuary chat backed by Redis & Socket.IO",
      "Dockerized backend, FCM push notifications & snarkjs verification",
    ],
    tech: [
      "Next.js 16",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Redis",
      "Socket.IO",
      "Docker",
      "snarkjs",
    ],
    liveUrl: "https://ventsafe.vercel.app/",
    liveLabel: "Live Demo",
  },
  {
    id: "literacy-app",
    index: "02",
    title: "Literacy App",
    subtitle: "3-Tier Early Literacy Mobile, Web & API Ecosystem",
    period: "Jul 2026 – Aug 2026",
    category: "Full-Stack",
    featured: true,
    description:
      "A comprehensive 3-tier early literacy platform combining a React Native (Expo) student mobile app, a Next.js 16 teacher/admin analytics portal, and a NestJS 11 REST backend.",
    highlights: [
      "6 interactive learning modules with expo-speech TTS & Android APK build",
      "Teacher/admin portal with Recharts analytics & Zustand state",
      "NestJS 11 API with JWT/Passport RBAC, Firebase Admin & Cloudinary",
    ],
    tech: [
      "React Native",
      "Expo",
      "Next.js 16",
      "NestJS 11",
      "Zustand",
      "Recharts",
      "Firebase",
    ],
    githubUrl: "https://github.com/JoeTechx/Literacy_App",
    liveUrl: "https://literacyapp.vercel.app/",
    liveLabel: "Live Demo (Dashboard)",
  },
  {
    id: "deila",
    index: "03",
    title: "DEILA (DASAYO Academy)",
    subtitle: "Interactive 3D WebGL Brand & Academy Platform",
    period: "Nov 2026",
    category: "3D & Motion",
    description:
      "Official web platform for DEILA architected around an interactive 3D extruded emblem and particle universe in Three.js with scroll-driven camera poses, synchronized preloader, and Framer Motion choreography.",
    highlights: [
      "Scroll-driven camera poses & extruded 3D emblem in React Three Fiber",
      "Synchronized preloader, multi-theme switcher & founder page",
      "Open Graph & Twitter SEO metadata",
    ],
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Three.js",
      "R3F / Drei",
      "Framer Motion",
      "Tailwind v4",
    ],
  },
  {
    id: "studytraka",
    index: "04",
    title: "StudyTraka",
    subtitle: "Full-Stack Study, Course & Exam Countdown Manager",
    period: "Jan 2026 – Mar 2026",
    category: "Full-Stack",
    description:
      "A full-stack academic planner with Day, Week, Month, and Agenda calendar views, reading lists, starred items, automated daily email reminders, and browser Web Push notifications.",
    highlights: [
      "Supabase auth & database with React Hook Form + Zod validation",
      "Automated daily email digests via Vercel Cron & Resend",
      "Service Worker browser Web Push notifications",
    ],
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Supabase",
      "Zod",
      "Web Push",
      "Resend",
    ],
    githubUrl: "https://github.com/JoeTechx/Study-Traka",
    liveUrl: "https://study-traka.vercel.app/",
    liveLabel: "Live Demo",
  },
  {
    id: "tabitha-bid",
    index: "05",
    title: "Tabitha 'B' I 'D'",
    subtitle: "Luxury Custom Women's Fashion Showcase",
    period: "Mar 2025 – Dec 2025",
    category: "3D & Motion",
    description:
      "An editorial luxury fashion experience featuring a zoom-parallax intro, Lenis smooth inertia scrolling, animated garment showcases, client appraisal carousels, and responsive lookbook galleries.",
    highlights: [
      "Zoom-parallax editorial hero & Lenis inertia scroll physics",
      "Multi-route showcase across Home, Gallery, Pricing & Contact",
    ],
    tech: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind v4",
      "Framer Motion",
      "Lenis",
    ],
    githubUrl: "https://github.com/JoeTechx/Tabitha_BID",
    liveUrl: "https://tabitha-bid.vercel.app/",
    liveLabel: "Live Demo",
  },
  {
    id: "ventsafe-eval",
    index: "06",
    title: "VentSafe Evaluation",
    subtitle: "Usability Survey & Admin Analytics Dashboard",
    period: "Jun 2026",
    category: "Frontend",
    description:
      "A standalone usability evaluation suite and authenticated admin analytics dashboard measuring VentSafe across usability, functionality, performance, and design.",
    highlights: [
      "Progressive-disclosure survey with light/dark glassmorphism UI",
      "Firebase Auth & Firestore persistence with Chart.js exportable analytics",
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Firebase", "Chart.js", "Vercel"],
    githubUrl: "https://github.com/JoeTechx/ventsafe-eval",
    liveUrl: "https://ventsafe-evaluation.vercel.app/",
    liveLabel: "Live Demo",
  },
  {
    id: "journal",
    index: "07",
    title: "Journal",
    subtitle: "Notion-Inspired Real-Time Document Workspace",
    period: "Oct 2023 – Nov 2023",
    category: "Full-Stack",
    description:
      "A Notion-style journaling workspace featuring a rich text editor, infinite nested documents, file uploads, customizable icons and covers, soft delete/recovery, and public note publishing.",
    highlights: [
      "Real-time document sync via Convex & Clerk authentication",
      "Collapsible responsive sidebar, light/dark mode & Edgestore uploads",
    ],
    tech: ["Next.js 13", "React", "TypeScript", "Convex", "Edgestore", "Clerk"],
    githubUrl: "https://github.com/JoeTechx/journal",
    liveUrl: "https://letjournal.vercel.app/",
    liveLabel: "Live Demo",
  },
  {
    id: "note-app",
    index: "08",
    title: "Note App",
    subtitle: "Minimalist Client-Side Note Manager",
    period: "Feb 2023",
    category: "Frontend",
    description:
      "A fast, clean client-side React note-taking application for creating, organizing, and deleting notes using modular components and responsive CSS layouts.",
    highlights: [
      "Instant note creation & deletion powered by React hooks",
      "Responsive CSS3 layout optimized for desktop and mobile",
    ],
    tech: ["React", "JavaScript", "CSS3"],
    githubUrl: "https://github.com/JoeTechx/Note_app",
    liveUrl: "https://jottingapp.netlify.app/",
    liveLabel: "Live Demo",
  },
  {
    id: "gymlens",
    index: "09",
    title: "Gymlens",
    subtitle: "Modular Fitness & Workout Exploration App",
    period: "Nov 2022 – Dec 2022",
    category: "Frontend",
    description:
      "A React fitness application for workout tracking and exercise discovery structured with modular components and automated Netlify production builds.",
    highlights: [
      "Modular React component architecture & responsive CSS UI",
      "Automated production deployment pipeline on Netlify",
    ],
    tech: ["React", "JavaScript", "CSS3", "Netlify"],
    githubUrl: "https://github.com/JoeTechx/gymlens",
    liveUrl: "https://gymlens.netlify.app/",
    liveLabel: "Live Demo",
  },
];
