export const site = {
  name: "Ashiq Rahman",
  title: "Founder & CTO @ QueueFree",
  tagline: "Building real systems that solve real problems — from architecture to production.",
  heroFocus: "QueueFree exists because hospitals lose hours every day to broken queue management. We're fixing that.",
  email: "sashiqrahman003@gmail.com",
  links: {
    startup: "https://queuefreehealth.com/",
    linkedin: "https://www.linkedin.com/in/ashiq-rahman-48a550314",
    github: "https://github.com/ASHIQ-003",
  },
};

export const about = {
  bio: "I'm a founder and full-stack systems engineer who builds end-to-end. As Founder & CTO of QueueFree, I lead every engineering decision — system architecture, backend APIs, frontend, cloud infrastructure, and product strategy. I don't prototype to demo; I build to ship. Every system I've created is live, functional, and publicly accessible. Healthcare needs better software — I'm building it.",
  toolsLabel: "What I build with",
  skills: [
    "Python",
    "React",
    "Flask / FastAPI",
    "PostgreSQL",
    "Supabase",
    "TypeScript",
    "REST APIs",
    "Vercel",
    "System Design",
    "AI Pipelines",
  ],
};

export const impact = {
  headline: "Shipped & operating",
  bullets: [
    "Founded QueueFree — a live healthcare SaaS platform managing patient flow in real time",
    "Designed and deployed a multi-tenant AI Security SOC WAF with real-time threat detection",
    "Shipped an AI OS Interface — a production-grade system UI, live and publicly accessible",
    "Full ownership across every layer: architecture, API, UI, database, and cloud deployment",
    "Every system live, functional, and publicly accessible — built to production standard",
  ],
  metrics: [
    { label: "Live deployed systems", value: "3+" },
    { label: "Healthcare startup founded", value: "1" },
    { label: "Founding team size", value: "Solo → 2" },
    { label: "Years building", value: "3+" },
  ],
};

export const foundersNote = {
  title: "Why we build",
  body: "We build because problems in the real world don't fix themselves. QueueFree started with a simple observation — hospitals waste hours daily on something software can solve. That's enough reason to build. Execution matters more than permission.",
};

export const techStack = {
  title: "The stack",
  subtitle: "Tools we reach for when shipping end-to-end — from interface to infrastructure.",
  groups: [
    { name: "Languages", items: ["Python", "JavaScript", "TypeScript"] },
    { name: "Frontend", items: ["React", "Vite", "Tailwind CSS", "HTML / CSS"] },
    { name: "Backend", items: ["Flask", "FastAPI", "REST APIs", "PostgreSQL", "SQLite"] },
    { name: "AI / Automation", items: ["ML Pipelines", "Threat Detection", "AI-assisted workflows"] },
    { name: "Cloud & Infrastructure", items: ["Vercel", "Supabase", "Git", "GitHub"] },
  ],
};

export const startup = {
  title: "QueueFree",
  role: "Founder & CTO",

  thesisTitle: "The thesis behind QueueFree",
  thesisBody: [
    "I've spent a lot of time watching how hospitals operate. The medical care is often world-class, but the operational infrastructure is broken. Patients wait for hours with zero visibility into when they will be seen. Doctors are overwhelmed by chaotic queues they can't control.",
    "QueueFree is my answer to that. It's a real-time platform that gives every clinic full visibility into their patient flow, and every patient a predictable wait time. It replaces clipboards and shouting with a silent, synchronized system.",
    "I built the entire stack from the ground up: the real-time database schema, the doctor-side interface, the admin analytics, and the cloud deployment. The goal isn't just to sell software—it's to eliminate preventable waiting in healthcare."
  ],

  stats: [
    { label: "Target Market", value: "India, then Global" },
    { label: "Status", value: "Deployed" },
    { label: "Founded", value: "2025" }
  ],

  url: "https://queuefreehealth.com/",
  imageSrc: "/queuefree-banner.png",
  figureCaption: "QueueFree — Live platform architecture.",
};

export const projects = [
  {
    id: "ai-os",
    title: "AI OS Interface",
    status: "live",
    problem:
      "Most tools don't pair a structured system surface with intuitive, interactive AI workflows — friction gets in the way of real use.",
    description:
      "A production AI-powered system interface with structured UI and interactive components. Built and deployed on Vercel.",
    proof: {
      status: "Live",
      type: "Full-stack system",
      host: "Vercel",
    },
    signals: ["Live system", "Deployed on Vercel", "End-to-end build"],
    features: [
      "Interactive UI",
      "Smooth transitions",
      "System-style interface design",
    ],
    tech: ["React", "Tailwind CSS"],
    demo: "https://ai-os-ui.vercel.app",
    repo: "https://github.com/ASHIQ-003/ai-os.git",
    imageSrc: "/ai-os-preview.png",
  },
  {
    id: "ai-security",
    title: "AI Security SOC WAF",
    status: "live",
    problem:
      "Raw logs and alerts rarely explain behaviour — security teams need real-time threat signals and clear context to respond fast.",
    description:
      "A production-grade Web Application Firewall with AI-driven threat detection, real-time request analysis, and a SOC-style dashboard for security monitoring.",
    proof: {
      status: "Live",
      type: "Full-stack system",
      host: "Vercel",
    },
    signals: ["Live system", "Deployed on Vercel", "Multi-tenant SaaS architecture"],
    features: [
      "Real-time threat detection",
      "SOC-style analytics dashboard",
      "API key-based auth & project isolation",
      "PostgreSQL-backed log persistence",
    ],
    tech: ["Python", "Flask", "PostgreSQL", "Supabase", "REST APIs"],
    demo: "https://aisecuritysystem.vercel.app/",
    repo: "https://github.com/ASHIQ-003/ai_security_system.git",
    imageSrc: "/AI Security SOC WAF-preview.png",
  },
  {
    id: "crisis-beacon",
    title: "CrisisBeacon",
    status: "live",
    problem:
      "Hotels and large venues lose critical minutes in emergencies — walkie-talkies, phone trees, and zero real-time coordination cost lives.",
    description:
      "An enterprise-grade real-time crisis detection and response platform for hospitality venues. Guests report emergencies via QR codes in seconds; staff coordinate through a live Command Center with sub-100ms WebSocket updates and smart auto-assignment.",
    proof: {
      status: "Ready",
      type: "Full-stack system",
      host: "Local / Self-hosted",
    },
    signals: ["WebSocket real-time", "PWA + Offline mesh", "Smart auto-assignment"],
    features: [
      "Zero-friction QR SOS portal (no app download)",
      "Sub-100ms real-time Command Center via Socket.io",
      "Automated staff assignment by role, floor & experience",
      "Offline BLE mesh recovery mode (Service Worker)",
      "IP rate limiting + geolocation confidence scoring",
      "PMS integration webhooks (ALICE, HotSOS, OPERA)",
    ],
    tech: ["React", "Node.js", "Socket.io", "Express", "Tailwind CSS", "Framer Motion"],
    demo: "https://frontend-one-nu-41.vercel.app/",
    repo: "https://github.com/ASHIQ-003/CrisisBeacon.git",
    imageSrc: "/crisisbeacon-preview.png",
  },
  {
    id: "huda",
    title: "HUDA — The Guidance",
    status: "live",
    problem:
      "Muslims need a single, beautiful, and reliable platform for Qur'an, Hadith, prayer tools, and daily worship — without ads, clutter, or poor UX.",
    description:
      "A premium all-in-one Islamic web app with Qur'an reading, continuous audio recitation, Hadith library, interactive Qiblah compass, Dhikr counter, Du'a library, and full offline support — built with a luxury dark UI and gold accents.",
    proof: {
      status: "Live",
      type: "Full-stack PWA",
      host: "Vercel",
    },
    signals: ["PWA + full offline", "Arabic audio streaming", "Gyroscope Qiblah"],
    features: [
      "Qur'an with Arabic fonts, English & Tamil translations",
      "Continuous gapless recitation player with lock-screen MediaSession",
      "Smart bookmarking — remembers where you left off",
      "Real-time Qiblah compass using device gyroscope",
      "Tactile Dhikr counter with haptic feedback & milestone tracking",
      "Full offline support via Service Worker caching",
    ],
    tech: ["React", "Vite", "Tailwind CSS", "PWA / Service Worker", "Web APIs"],
    demo: "https://huda-zeta.vercel.app/",
    repo: "https://github.com/ASHIQ-003/HUDA.git",
    imageSrc: "/huda-preview.png",
  },
];

export const education = [
  {
    title: "B.Tech — Computer Science Engineering (AI & Data Science)",
    period: "2024 – 2028",
    detail: "Hindustan Institute of Technology and Science, Chennai",
  },
];

export const experience = [
  {
    title: "Founder & CTO — QueueFree",
    period: "2025 – Present",
    detail: "Leading all engineering and product at QueueFree — a healthcare SaaS platform built to replace broken hospital queue systems. Responsible for system architecture, backend, frontend, cloud deployment, and product direction.",
  },
  {
    title: "Independent Systems Engineer",
    period: "2025 – Present",
    detail: "Designed and shipped two production systems: an AI Security SOC WAF (multi-tenant SaaS, PostgreSQL, Supabase, Flask, Vercel) and an AI OS Interface (React, Tailwind). Both live and publicly accessible.",
  },
];

export const buildingTowards = [
  "2026 — Pilot launch with clinics in Chennai",
  "2026 — Admin-facing analytics dashboard v1",
  "2026 — Offline-first mobile interface for frontline staff",
  "2026 — Automated appointment routing with predictive wait times",
];

export const certificates = [
  // ── Anthropic ────────────────────────────────────────────────
  {
    id: "anthropic-bedrock",
    title: "Claude in Amazon Bedrock",
    issuer: "Anthropic",
    date: "May 2026",
    credentialId: "42ccbr5dvzbw",
    category: "AI/ML",
    verifyUrl: "https://www.credential.net/42ccbr5dvzbw",
  },
  {
    id: "anthropic-api",
    title: "Building with the Claude API",
    issuer: "Anthropic",
    date: "May 2026",
    credentialId: "wpoaijyhgyk3",
    category: "AI/ML",
    verifyUrl: "https://www.credential.net/wpoaijyhgyk3",
  },
  // ── Google ───────────────────────────────────────────────────
  {
    id: "google-adk",
    title: "Engineer AI Agents with Agent Development Kit (ADK)",
    issuer: "Google",
    date: "Apr 2026",
    credentialId: null,
    category: "AI/ML",
    verifyUrl: "https://www.cloudskillsboost.google/public_profiles/ashiq-rahman",
  },
  {
    id: "google-cloud-eng",
    title: "Google Cloud Engineering Certificate",
    issuer: "Google",
    date: "Apr 2026",
    credentialId: null,
    category: "Cloud",
    verifyUrl: "https://www.cloudskillsboost.google/public_profiles/ashiq-rahman",
  },
  {
    id: "google-terraform",
    title: "Build Infrastructure with Terraform on Google Cloud",
    issuer: "Google",
    date: "Apr 2026",
    credentialId: null,
    category: "Cloud",
    verifyUrl: "https://www.cloudskillsboost.google/public_profiles/ashiq-rahman",
  },
  // ── Forage ───────────────────────────────────────────────────
  {
    id: "forage-cba",
    title: "Commonwealth Bank — Tech Explorer Job Simulation",
    issuer: "Forage",
    date: "Apr 2026",
    credentialId: "ZfRDw9ryngrwMNpmT",
    category: "Data",
    verifyUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/ZfRDw9ryngrwMNpmT.pdf",
  },
  {
    id: "forage-quantium",
    title: "Quantium — Data Analytics Job Simulation",
    issuer: "Forage",
    date: "Feb 2026",
    credentialId: "4hoMtq2WvpyB4bv99",
    category: "Data",
    verifyUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/4hoMtq2WvpyB4bv99.pdf",
  },
  {
    id: "forage-tata",
    title: "Tata — Cybersecurity Analyst Job Simulation",
    issuer: "Forage",
    date: "Feb 2026",
    credentialId: "sZAQytLfERb3XcDD5",
    category: "Security",
    verifyUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/sZAQytLfERb3XcDD5.pdf",
  },
  {
    id: "forage-deloitte",
    title: "Deloitte Australia — Data Analytics Job Simulation",
    issuer: "Forage",
    date: "Feb 2026",
    credentialId: "bTxMxJX8oqkXbJcBZ",
    category: "Data",
    verifyUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/bTxMxJX8oqkXbJcBZ.pdf",
  },
  {
    id: "forage-mastercard",
    title: "Mastercard — Advisors & Consulting Services Job Simulation",
    issuer: "Forage",
    date: "Feb 2026",
    credentialId: "Czgeg2DwdndLthoKj",
    category: "Data",
    verifyUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Czgeg2DwdndLthoKj.pdf",
  },
  // ── Coursera ─────────────────────────────────────────────────
  {
    id: "coursera-genai-health",
    title: "Introduction to Generative AI in Healthcare",
    issuer: "Coursera",
    date: "Feb 2026",
    credentialId: "MWLNIBKZ4TML",
    category: "AI/ML",
    verifyUrl: "https://www.coursera.org/account/accomplishments/verify/MWLNIBKZ4TML",
  },
  {
    id: "coursera-wix",
    title: "Develop a Company Website with Wix",
    issuer: "Coursera",
    date: "Feb 2026",
    credentialId: "PY3IMEWOT51I",
    category: "Other",
    verifyUrl: "https://www.coursera.org/account/accomplishments/verify/PY3IMEWOT51I",
  },
  // ── United Latino Students Association ───────────────────────
  {
    id: "ulsa-genai-healthcare",
    title: "GenAI for Healthcare: Transforming Personalized Care",
    issuer: "United Latino Students Association",
    date: "Feb 2026",
    credentialId: "RXAXH9QID18C",
    category: "AI/ML",
    verifyUrl: "https://www.coursera.org/account/accomplishments/verify/RXAXH9QID18C",
  },
  {
    id: "ulsa-genai-intro",
    title: "Generative AI: Introduction and Applications",
    issuer: "United Latino Students Association",
    date: "Feb 2026",
    credentialId: "MLD1375MFKQ4",
    category: "AI/ML",
    verifyUrl: "https://www.coursera.org/account/accomplishments/verify/MLD1375MFKQ4",
  },
  {
    id: "ulsa-ai-curve",
    title: "Stay Ahead of the AI Curve",
    issuer: "United Latino Students Association",
    date: "Feb 2026",
    credentialId: "P8AQIJCK9AMF",
    category: "AI/ML",
    verifyUrl: "https://www.coursera.org/account/accomplishments/verify/P8AQIJCK9AMF",
  },
  {
    id: "ulsa-responsible",
    title: "Use AI Responsibly",
    issuer: "United Latino Students Association",
    date: "Feb 2026",
    credentialId: "X9LKL6THY57I",
    category: "AI/ML",
    verifyUrl: "https://www.coursera.org/account/accomplishments/verify/X9LKL6THY57I",
  },
  {
    id: "ulsa-prompting",
    title: "Discover the Art of Prompting",
    issuer: "United Latino Students Association",
    date: "Feb 2026",
    credentialId: "OPHWWI3FBI8H",
    category: "AI/ML",
    verifyUrl: "https://www.coursera.org/account/accomplishments/verify/OPHWWI3FBI8H",
  },
  {
    id: "ulsa-productivity",
    title: "Maximize Productivity With AI Tools",
    issuer: "United Latino Students Association",
    date: "Feb 2026",
    credentialId: "YRT0L9TD0I5C",
    category: "AI/ML",
    verifyUrl: "https://www.coursera.org/account/accomplishments/verify/YRT0L9TD0I5C",
  },
  // ── Canva ─────────────────────────────────────────────────────
  {
    id: "canva-essentials",
    title: "Canva Essentials",
    issuer: "Canva",
    date: "Feb 2026",
    credentialId: "4e433b",
    category: "Other",
    verifyUrl: "https://www.canva.com/certifications/verify/4e433b",
  },
  // ── HP LIFE ───────────────────────────────────────────────────
  {
    id: "hplife-critical-thinking",
    title: "Critical Thinking in the AI Era",
    issuer: "HP LIFE",
    date: "Feb 2026",
    credentialId: "f9d1f5a7-beb5-4de9-a95d-fbe2660975d1",
    category: "AI/ML",
    verifyUrl: "https://www.life-global.org/certificate/f9d1f5a7-beb5-4de9-a95d-fbe2660975d1",
  },
  {
    id: "hplife-networking",
    title: "Professional Networking for Career Growth",
    issuer: "HP LIFE",
    date: "Feb 2026",
    credentialId: "fed9c449-418f-446d-a7e9-8c0be1c25bf4",
    category: "Other",
    verifyUrl: "https://www.life-global.org/certificate/fed9c449-418f-446d-a7e9-8c0be1c25bf4",
  },
];

export const navLinks = [
  { href: "#about", label: "About", id: "about" },
  { href: "#impact", label: "Impact", id: "impact" },
  { href: "#stack", label: "Stack", id: "stack" },
  { href: "#startup", label: "QueueFree", id: "startup" },
  { href: "#projects", label: "Projects", id: "projects" },
  { href: "#certificates", label: "Certs", id: "certificates" },
  { href: "#experience", label: "Timeline", id: "experience" },
  { href: "#contact", label: "Contact", id: "contact" },
];

export const testimonials = [];

export const navSpyIds = navLinks.map((l) => l.id);
