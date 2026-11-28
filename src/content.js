// ─────────────────────────────────────────────────────────────
// content.js  –  Single source of truth for the portfolio
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Ashiq Rahman",
  title: "Founder · Software Engineer · Applied ML Builder",
  tagline: "Building software systems, experimenting with machine learning, and turning ideas into working products.",
  heroFocus: "I build from the ground up — architecture to deployment. Founded QueueFree to solve a real problem in hospital operations. Currently working on applied ML research using real aerospace datasets.",
  email: "sashiqrahman003@gmail.com",
  domain: "https://ashiq.dpdns.org",
  links: {
    startup: "https://queuefreehealth.com/",
    linkedin: "https://www.linkedin.com/in/ashiq-rahman-s-48a550314",
    github: "https://github.com/ASHIQ-003",
    resume: "/resume.pdf",
  },
};

export const about = {
  bio: "I'm a B.Tech CSE (AI & Data Science) student and founder who actually ships. I started QueueFree because I saw hospitals wasting hours on a problem software could fix. I designed the system architecture, wrote the backend APIs, built the frontend, and deployed it — solo. Outside of QueueFree, I'm building an LSTM-based machine learning model for turbofan engine RUL estimation using NASA's C-MAPSS benchmark datasets — not because someone assigned it, but because time-series degradation modelling is a genuinely hard problem worth solving.",
  toolsLabel: "What I build with",
  skills: [
    "Python",
    "React",
    "Flask / FastAPI",
    "PostgreSQL",
    "Supabase",
    "TypeScript",
    "REST APIs",
    "LSTM / Deep Learning",
    "Pandas / NumPy",
    "Vercel",
    "System Design",
    "Git / GitHub",
  ],
};

export const impact = {
  headline: "Built & deployed",
  bullets: [
    "Founded QueueFree Technologies — real-time hospital OPD queue infrastructure, built and deployed end-to-end",
    "Architected and shipped a multi-tenant Web Application Firewall with real-time threat detection and dashboard",
    "Built an AI OS Interface — a frontend and systems-interface experiment, deployed and publicly accessible",
    "Working on turbofan engine RUL estimation using NASA C-MAPSS datasets and LSTM sequence modelling",
    "Full ownership across every layer: system design, backend APIs, frontend, database, and cloud deployment",
  ],
  metrics: [
    { label: "Products founded", value: "1" },
    { label: "Live deployed systems", value: "3+" },
    { label: "ML research projects", value: "1" },
    { label: "Certifications earned", value: "30+" },
  ],
};

export const foundersNote = {
  title: "Why I build",
  body: "Problems in the real world don't fix themselves. QueueFree started with a simple observation — hospitals waste hours daily on something software can solve. That observation became a product. I'm not waiting for permission to build something that matters.",
};

export const techStack = {
  title: "The stack",
  subtitle: "Tools I reach for when building end-to-end — from interface to infrastructure.",
  groups: [
    { name: "Languages", items: ["Python", "JavaScript", "TypeScript"] },
    { name: "Frontend", items: ["React", "Vite", "Tailwind CSS", "HTML / CSS"] },
    { name: "Backend", items: ["Flask", "FastAPI", "REST APIs", "PostgreSQL", "SQLite", "Supabase"] },
    { name: "Machine Learning", items: ["LSTM", "Pandas", "NumPy", "scikit-learn", "Matplotlib", "Time-Series Analysis"] },
    { name: "Cloud & Infrastructure", items: ["Vercel", "Git", "GitHub", "Linux"] },
  ],
};

export const startup = {
  title: "QueueFree",
  role: "Founder & CTO",

  thesisTitle: "Why QueueFree exists",
  thesisBody: [
    "Hospitals lose hours every day to broken queue management. Patients arrive with no idea when they'll be seen. Doctors and reception staff manage it manually — clipboards, shouting names, guesswork. The medical care is often good. The operational infrastructure around it is not.",
    "QueueFree is real-time hospital OPD queue infrastructure. It gives clinics full visibility into their patient flow, and patients a predictable wait. It replaces clipboard workflows with a silent, synchronized system that works across patient-facing, doctor-side, and admin interfaces.",
    "I built the entire stack: the real-time database schema, backend APIs, doctor-side interface, admin analytics, and cloud deployment. QueueFree is deployed and functional. Active hospital validation is ongoing.",
  ],

  stats: [
    { label: "Status", value: "Deployed" },
    { label: "Founded", value: "2025" },
    { label: "Market", value: "Healthcare / India" },
  ],

  url: "https://queuefreehealth.com/",
  imageSrc: "/queuefree-banner.png",
  figureCaption: "QueueFree — Real-time hospital queue management platform.",
};

export const projects = [
  // ── Turbofan ML (Featured) ─────────────────────────────────
  {
    id: "turbofan-rul",
    title: "Turbofan Engine Remaining Useful Life Estimation",
    status: "in-progress",
    problem:
      "Aircraft turbofan engines degrade over thousands of operating cycles. Knowing how much useful life remains before an engine needs maintenance — Remaining Useful Life (RUL) — is critical for safety scheduling and cost reduction. The challenge is modelling degradation accurately from noisy multivariate sensor data.",
    description:
      "Applied ML research project using NASA's C-MAPSS turbofan engine benchmark datasets (FD001–FD004). Training LSTM sequence models to estimate RUL from multivariate time-series sensor readings. Experiments include cross-dataset evaluation, multi-seed validation, PHM08 scoring, and per-engine truncated evaluation.",
    proof: {
      status: "In Progress",
      type: "ML Research",
      host: "GitHub",
    },
    signals: ["NASA C-MAPSS benchmark", "LSTM sequence modelling", "Multi-dataset evaluation"],
    features: [
      "FD001–FD004 datasets (single & multi-condition)",
      "Multivariate sensor time-series analysis",
      "LSTM-based degradation modelling",
      "PHM08 scoring function",
      "RUL-range analysis and per-engine evaluation",
      "Cross-dataset generalisability experiments",
    ],
    tech: ["Python", "LSTM", "Pandas", "NumPy", "scikit-learn", "Matplotlib"],
    note: "Experiments are ongoing. Benchmark metrics will be published after full FD002–FD004 evaluation and audit.",
    github: "https://github.com/ASHIQ-003",
    demo: null,
    featured: true,
  },

  // ── AI OS Interface ─────────────────────────────────────────
  {
    id: "ai-os",
    title: "AI OS Interface",
    status: "live",
    problem:
      "Exploring what a structured system-style UI looks like when paired with AI-driven interactions — the kind of interface that feels like a working environment, not a chatbot wrapper.",
    description:
      "A frontend and systems-interface experiment. Builds a system-style UI with structured panels, interactive components, and smooth transitions. Deployed on Vercel.",
    proof: {
      status: "Live",
      type: "Frontend / Interface Experiment",
      host: "Vercel",
    },
    signals: ["Live and deployed", "End-to-end build", "Vercel"],
    features: [
      "System-style UI design",
      "Interactive panel components",
      "Smooth transitions and animations",
      "Responsive layout",
    ],
    tech: ["React", "Tailwind CSS", "Vite"],
    github: "https://github.com/ASHIQ-003/ai-os",
    demo: "https://ai-os-five.vercel.app/",
    featured: false,
  },

  // ── AI Security WAF ─────────────────────────────────────────
  {
    id: "ai-security",
    title: "Web Application Firewall & Security Monitor",
    status: "live",
    problem:
      "Most small-scale deployments lack any real-time threat visibility — requests hit the backend and there's no layer inspecting or logging security events. Building a WAF from scratch forces you to understand what that inspection actually looks like.",
    description:
      "A multi-tenant Web Application Firewall with request inspection, real-time threat detection, security event logging, and a monitoring dashboard. Built with Flask, backed by PostgreSQL, and secured with API-key authentication.",
    proof: {
      status: "Live",
      type: "Full-stack security system",
      host: "Deployed",
    },
    signals: ["Request inspection pipeline", "Real-time threat detection", "PostgreSQL persistence", "API-key auth"],
    features: [
      "HTTP request inspection and filtering",
      "Real-time threat detection and event logging",
      "Security events dashboard",
      "API-key authentication layer",
      "PostgreSQL-backed persistence",
      "Flask backend architecture",
    ],
    tech: ["Python", "Flask", "PostgreSQL", "React", "REST API"],
    github: "https://github.com/ASHIQ-003/ai_security_system",
    demo: null,
    featured: false,
  },
];

// ─────────────────────────────────────────────────────────────
// EXPERIENCE / TIMELINE
// ─────────────────────────────────────────────────────────────
export const experience = [
  {
    id: "queuefree-founder",
    role: "Founder & CTO",
    company: "QueueFree Technologies Private Limited",
    period: "2025 – Present",
    description:
      "Founded and built QueueFree from the ground up. Designed the system architecture, wrote backend APIs, built the patient and doctor-side interfaces, and deployed the platform. Leading all engineering and product decisions.",
    tags: ["Founder", "Full-stack", "System Design", "Healthcare"],
  },
  {
    id: "btech",
    role: "B.Tech — Computer Science Engineering",
    company: "AI & Data Science",
    period: "2023 – 2027",
    description:
      "Undergraduate degree with a specialisation in Artificial Intelligence and Data Science. Working on machine learning research, systems engineering, and product development alongside coursework.",
    tags: ["AI", "Data Science", "Machine Learning", "Software Engineering"],
  },
];

// ─────────────────────────────────────────────────────────────
// CERTIFICATES
// ─────────────────────────────────────────────────────────────
export const certificates = [
  // ── Google ───────────────────────────────────────────────────
  {
    id: "google-ai-essentials",
    title: "Google AI Essentials",
    issuer: "Google",
    date: "Mar 2026",
    credentialId: "google-ai-essentials",
    category: "AI/ML",
    verifyUrl: "https://www.coursera.org/account/accomplishments/verify/",
  },
  // ── Anthropic ────────────────────────────────────────────────
  {
    id: "anthropic-claude",
    title: "Anthropic — Prompt Engineering with Claude",
    issuer: "Anthropic",
    date: "Mar 2026",
    credentialId: "anthropic-claude-cert",
    category: "AI/ML",
    verifyUrl: "https://www.coursera.org/account/accomplishments/verify/",
  },
  // ── Forage ───────────────────────────────────────────────────
  {
    id: "forage-bcg",
    title: "BCG — GenAI Job Simulation",
    issuer: "Forage",
    date: "Apr 2026",
    credentialId: "ZfRDw9ryngrwMNpmT",
    category: "Data",
    verifyUrl: "https://www.theforage.com/certificates/ZfRDw9ryngrwMNpmT",
  },
  {
    id: "forage-quantium",
    title: "Quantium — Data Analytics Job Simulation",
    issuer: "Forage",
    date: "Feb 2026",
    credentialId: "4hoMtq2WvpyB4bv99",
    category: "Data",
    verifyUrl: "https://www.theforage.com/certificates/4hoMtq2WvpyB4bv99",
  },
  {
    id: "forage-tata",
    title: "Tata — Cybersecurity Analyst Job Simulation",
    issuer: "Forage",
    date: "Feb 2026",
    credentialId: "sZAQytLfERb3XcDD5",
    category: "Security",
    verifyUrl: "https://www.theforage.com/certificates/sZAQytLfERb3XcDD5",
  },
  {
    id: "forage-deloitte",
    title: "Deloitte — Data Analytics Job Simulation",
    issuer: "Forage",
    date: "Feb 2026",
    credentialId: "bTxMxJX8oqkXbJcBZ",
    category: "Data",
    verifyUrl: "https://www.theforage.com/certificates/bTxMxJX8oqkXbJcBZ",
  },
  {
    id: "forage-mastercard",
    title: "Mastercard — Advisors & Consulting Job Simulation",
    issuer: "Forage",
    date: "Feb 2026",
    credentialId: "Czgeg2DwdndLthoKj",
    category: "Data",
    verifyUrl: "https://www.theforage.com/certificates/Czgeg2DwdndLthoKj",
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