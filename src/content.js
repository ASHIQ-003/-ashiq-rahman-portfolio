export const site = {
  name: "Ashiq Rahman",
  title: "Founder & CTO · Software & ML Builder",
  tagline:
    "I build software products around real-world problems — and test machine-learning ideas against data, not hype.",
  heroFocus:
    "Currently building QueueFree, a real-time OPD queue platform, and developing an LSTM-based turbofan Remaining Useful Life (RUL) research workflow using NASA C-MAPSS data.",
  email: "sashiqrahman003@gmail.com",
  location: "Chennai, India",
  availability: "Open to software engineering and machine-learning internships, and technical collaborations.",
  links: {
    startup: "https://queuefreehealth.com/",
    linkedin: "https://www.linkedin.com/in/ashiq-rahman-48a550314",
    github: "https://github.com/ASHIQ-003",
  },
};

export const about = {
  bio:
    "I'm a B.Tech Computer Science student specialising in AI & Data Science, and the Founder & CTO of QueueFree. I enjoy taking a problem from its first sketch through architecture, implementation, testing, and deployment. My work currently sits across two tracks: building practical product infrastructure for healthcare operations, and developing machine-learning experiments for time-series problems such as turbofan engine Remaining Useful Life estimation. I care about understanding the system, measuring what works, and being honest about what is still unfinished.",
  toolsLabel: "Technical strengths",
  skills: [
    "Python",
    "JavaScript",
    "TypeScript",
    "React",
    "Flask",
    "FastAPI",
    "PostgreSQL",
    "Supabase",
    "REST API design",
    "LSTM sequence models",
    "Time-series analysis",
    "Model evaluation",
    "Git & GitHub",
    "Vercel",
  ],
};

export const impact = {
  headline: "Evidence over adjectives",
  bullets: [
    "Founded QueueFree and lead product and engineering for a real-time OPD queue platform with a deployed MVP.",
    "Work across patient, doctor/staff, and admin workflows — from queue logic and backend services to the user interface and deployment.",
    "Developing LSTM-based Remaining Useful Life experiments on NASA C-MAPSS turbofan data, with evaluation across FD001–FD004.",
    "Built and deployed independent engineering projects, including a Flask-based web application firewall prototype and a React system-style interface.",
    "Approach projects end to end: problem framing, architecture, implementation, testing, documentation, and deployment.",
  ],
  metrics: [
    { label: "Product leadership", value: "Founder & CTO" },
    { label: "Academic track", value: "B.Tech · AI & DS" },
    { label: "ML research", value: "C-MAPSS · FD001–FD004" },
    { label: "Public engineering demos", value: "2" },
  ],
};

export const foundersNote = {
  title: "How I approach building",
  body:
    "I would rather show a working system, a reproducible experiment, and the limits of both than rely on big claims. The goal is to make useful things, understand why they work, and keep improving them.",
};

export const techStack = {
  title: "Technical toolkit",
  subtitle:
    "A practical toolkit across product engineering, backend systems, data work, and applied machine learning.",
  groups: [
    { name: "Languages", items: ["Python", "JavaScript", "TypeScript"] },
    { name: "Frontend", items: ["React", "Vite", "Tailwind CSS", "HTML / CSS"] },
    { name: "Backend & Data", items: ["Flask", "FastAPI", "REST APIs", "PostgreSQL", "SQLite", "Supabase"] },
    { name: "Applied ML", items: ["LSTM", "Time-series modelling", "Model evaluation", "NASA C-MAPSS"] },
    { name: "Tools & Deployment", items: ["Git", "GitHub", "Vercel", "Railway"] },
  ],
};

export const startup = {
  title: "QueueFree",
  role: "Founder & CTO",
  thesisTitle: "A real-time queue layer for OPD workflows",
  thesisBody: [
    "QueueFree is being built around a practical operational gap: patients often have little visibility into outpatient department queues, while clinics rely on manual coordination to keep visits moving.",
    "The platform is designed as a standalone queue layer. Patients can join through a QR code or link and follow their token, queue position, and estimated wait. Doctors and staff manage the active queue, while administrators get an operational view of doctors and patient flow.",
    "The current queue approach is deliberately transparent: estimated wait is based on the number of patients ahead and observed average consultation time. QueueFree is not positioned as an AI-powered queue engine.",
    "The MVP is deployed. The next important proof point is validating the workflow with clinics and improving it from real operational feedback — not claiming adoption or impact before that evidence exists."
  ],
  stats: [
    { label: "Product", value: "OPD queue infrastructure" },
    { label: "Stage", value: "MVP deployed" },
    { label: "Architecture", value: "Standalone queue layer" },
    { label: "Founded", value: "2025" }
  ],
  url: "https://queuefreehealth.com/",
  imageSrc: "/queuefree-banner.png",
  figureCaption: "QueueFree — product overview.",
};

export const projects = [
  {
    id: "turbofan-rul",
    title: "Turbofan Engine Remaining Useful Life Estimation",
    category: "Applied ML · Predictive maintenance research",
    status: "In progress",
    problem:
      "Engine degradation appears across multiple sensor streams. Estimating Remaining Useful Life from those signals is a time-series modelling problem; it is not the same as predicting an exact failure time.",
    description:
      "Developing an LSTM-based benchmarking workflow using NASA's C-MAPSS simulated turbofan degradation datasets. The work evaluates model behaviour across FD001–FD004 and focuses on reproducible, carefully audited RUL metrics.",
    contribution:
      "Designing and running the sequence-model experiments and evaluation workflow, including multi-seed runs, fold-based validation, truncated-window evaluation, and final-cycle analysis.",
    details: [
      "NASA C-MAPSS subsets: FD001, FD002, FD003, and FD004",
      "LSTM sequence-model experiments",
      "Per-engine truncated and final-cycle evaluation",
      "RUL-range slices and PHM08 score reporting",
      "Results remain under benchmark audit before publication",
    ],
    tech: ["Python", "LSTM", "Time-series", "NASA C-MAPSS", "Model evaluation"],
    visual: {
      eyebrow: "RESEARCH NOTE / 01",
      heading: "Remaining Useful Life",
      supporting: "Sensor sequences → degradation patterns → estimated cycles remaining",
      footnote: "NASA C-MAPSS · FD001 / FD002 / FD003 / FD004",
      chips: ["MULTIVARIATE DATA", "SEQUENCE MODEL", "BENCHMARKING"],
    },
    linksNote: "Full benchmark tables and the repository will be added after the evaluation audit is complete.",
  },
  {
    id: "ai-security",
    title: "Web Application Firewall & Security Monitor",
    category: "Backend engineering · Security",
    status: "Deployed demo",
    problem:
      "Raw request logs can be difficult to interpret. A useful security tool needs to inspect incoming traffic, record security events, and make those events easier to review.",
    description:
      "A Flask-based web application firewall prototype with request analysis, API-key-based project separation, PostgreSQL-backed event persistence, and a SOC-style monitoring interface.",
    contribution:
      "Built the application workflow across the Flask API, request inspection, persistence layer, and monitoring dashboard integration.",
    details: [
      "Request inspection and security-event logging",
      "API-key authentication and project isolation",
      "PostgreSQL-backed event persistence",
      "SOC-style monitoring interface",
    ],
    tech: ["Python", "Flask", "PostgreSQL", "Supabase", "REST APIs"],
    demo: "https://aisecuritysystem.vercel.app/",
    repo: "https://github.com/ASHIQ-003/ai_security_system",
    visual: {
      eyebrow: "ENGINEERING BUILD / 02",
      heading: "Security event pipeline",
      supporting: "Incoming request → inspection → event record → monitoring view",
      footnote: "Flask API · PostgreSQL · Project-level authentication",
      chips: ["BACKEND", "REQUEST ANALYSIS", "MONITORING"],
    },
  },
  {
    id: "ai-os",
    title: "AI OS Interface",
    category: "Frontend engineering · Interface experiment",
    status: "Deployed demo",
    problem:
      "Complex tools need interfaces that make structured information and interactive workflows easier to explore.",
    description:
      "A React-based system-style web interface exploring interactive components, structured UI patterns, and a desktop-inspired experience. It is an interface experiment, not a standalone operating system.",
    contribution:
      "Designed and implemented the frontend experience, component interactions, and responsive styling.",
    details: [
      "Interactive system-style interface",
      "Reusable React components",
      "Responsive layouts and transitions",
    ],
    tech: ["React", "Tailwind CSS", "JavaScript"],
    demo: "https://ai-os-ui.vercel.app/",
    repo: "https://github.com/ASHIQ-003/ai-os",
    visual: {
      eyebrow: "INTERFACE BUILD / 03",
      heading: "A system-style workspace",
      supporting: "Composable UI · Interactive surfaces · Responsive behaviour",
      footnote: "React · Tailwind CSS",
      chips: ["FRONTEND", "COMPONENT DESIGN", "INTERACTION"],
    },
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
    detail:
      "Founded the product and lead its technical direction. Work spans OPD queue workflows, system architecture, backend services, frontend experiences, data flow, and deployment.",
  },
  {
    title: "Independent Software & ML Projects",
    period: "2025 – Present",
    detail:
      "Build and document independent projects across backend security, interactive interfaces, and applied machine-learning experiments. Focus on implementation quality, evaluation, and clear technical communication.",
  },
];

export const buildingTowards = [
  "QueueFree — strengthen the core OPD workflows and prepare the product for clinic validation.",
  "Turbofan RUL research — complete and audit the multi-dataset benchmark before publishing results.",
  "Engineering practice — improve test coverage, reproducibility, architecture notes, and project documentation.",
];

export const navLinks = [
  { href: "#about", label: "About", id: "about" },
  { href: "#impact", label: "Proof", id: "impact" },
  { href: "#stack", label: "Toolkit", id: "stack" },
  { href: "#startup", label: "QueueFree", id: "startup" },
  { href: "#projects", label: "Work", id: "projects" },
  { href: "#experience", label: "Journey", id: "experience" },
  { href: "#contact", label: "Contact", id: "contact" },
];

export const testimonials = [];

export const navSpyIds = navLinks.map((l) => l.id);
