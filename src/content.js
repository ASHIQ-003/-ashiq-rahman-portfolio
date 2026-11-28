export const site = {
  name: "Ashiq Rahman",
  headlineRole: "Founder · Software Engineer · Applied ML Builder",
  title: "Founder & CTO @ QueueFree",
  tagline:
    "I build software systems around real-world operational problems — and test machine-learning models against controlled data, not hype.",
  heroFocus:
    "Founder & CTO of QueueFree Technologies (real-time hospital OPD queue infrastructure) and researcher behind TurbofanGuard (leakage-controlled LSTM RUL estimation on NASA C-MAPSS). B.Tech CSE — AI & Data Science in Chennai.",
  email: "sashiqrahman003@gmail.com",
  location: "Chennai, India",
  availability: "Open to software engineering & applied ML roles, internships, and technical collaborations.",
  domain: "https://ashiq.dpdns.org",
  portrait: "/ashiq-rahman.jpg",
  links: {
    startup: "https://queuefreehealth.com/",
    linkedin: "https://www.linkedin.com/in/ashiq-rahman-s-48a550314",
    github: "https://github.com/ASHIQ-003",
    resume: "/resume.pdf",
  },
};

export const selectedWorkHighlights = [
  {
    id: "queuefree",
    tag: "Flagship Startup · Healthcare Infrastructure",
    title: "QueueFree",
    summary:
      "Real-time hospital OPD queue infrastructure replacing manual clinic coordination with synchronized QR check-in, doctor controls, and admin operations.",
    meta: "Next.js · TypeScript · Firestore · MVP Deployed",
    href: "#startup",
  },
  {
    id: "turbofan-rul",
    tag: "Applied ML Research · Time-Series",
    title: "TurbofanGuard (RUL Estimation)",
    summary:
      "Leakage-controlled LSTM & gradient-boosted Remaining Useful Life research on NASA C-MAPSS datasets with audited FD001 & FD003 benchmarks.",
    meta: "PyTorch LSTM · XGBoost · SHAP · C-MAPSS",
    href: "#projects",
  },
];

export const about = {
  bio: "I am a B.Tech Computer Science Engineering student specialising in Artificial Intelligence and Data Science at Hindustan Institute of Technology and Science, Chennai, and the Founder & CTO of QueueFree Technologies Private Limited. I like owning a problem from first principles through architecture, backend APIs, interface design, evaluation, and deployment. Right now my work spans two tracks: shipping practical hospital queue software at QueueFree, and running reproducible, anti-leakage machine-learning experiments on multivariate sensor degradation.",
  principles: [
    "Ship working software with clear system boundaries before adding complexity.",
    "Prefer deterministic logic where transparency matters (like clinic queue wait times) over forced AI claims.",
    "Report machine-learning experiments with engine-disjoint splits, variance across seeds, and explicit limitations.",
  ],
  toolsLabel: "Core focus areas",
  skills: [
    "Full-Stack Product Engineering",
    "Next.js & React",
    "TypeScript & Python",
    "Flask / REST APIs",
    "Firebase Firestore & PostgreSQL",
    "PyTorch LSTM & Sequence Modelling",
    "XGBoost / LightGBM / SHAP",
    "Anti-Leakage ML Evaluation",
  ],
};

export const impact = {
  headline: "Execution & engineering proof",
  subtitle:
    "Every claim below corresponds to deployed software, public repositories, or audited experiment logs.",
  bullets: [
    "Founded QueueFree Technologies Private Limited and built the end-to-end OPD queue web application (Next.js, TypeScript, Firebase Firestore atomic transactions, and role-based dashboards).",
    "Built TurbofanGuard on NASA C-MAPSS with strict engine-disjoint splits, automated anti-leakage tests, and audited FD001 & FD003 benchmarks (LSTM RMSE 12.30 on FD001 vs 14.73 XGBoost).",
    "Engineered a Flask-based Web Application Firewall & SOC Monitor with HTTP request inspection middleware, multi-signal scoring, API-key isolation, and PostgreSQL persistence.",
    "Designed and deployed an interactive React systems-interface experiment (AI OS Interface) alongside foundational coursework in AI & Data Science.",
  ],
  metrics: [
    { label: "Flagship startup", value: "QueueFree" },
    { label: "Degree track", value: "B.Tech AI & DS" },
    { label: "Audited ML subsets", value: "FD001 & FD003" },
    { label: "Best FD001 OOF RMSE", value: "12.30 ± 0.78" },
  ],
};

export const foundersNote = {
  title: "Engineering perspective",
  body: "I would rather show a real architecture diagram, an audited benchmark table with its failure buckets, and an honest note about what is still in progress than inflate numbers for effect.",
};

export const techStack = {
  title: "Technical capabilities",
  subtitle:
    "The tools I actively use across product engineering, backend APIs, databases, and applied ML research.",
  groups: [
    {
      name: "Languages",
      items: ["Python", "TypeScript", "JavaScript", "SQL"],
    },
    {
      name: "Frontend & Product",
      items: ["Next.js", "React", "Vite", "Tailwind CSS", "PWA / Service Workers"],
    },
    {
      name: "Backend & Persistence",
      items: ["Flask", "FastAPI", "REST APIs", "Firebase Firestore", "PostgreSQL", "SQLite", "Twilio / FCM"],
    },
    {
      name: "Applied ML & Data",
      items: ["PyTorch (LSTM)", "XGBoost", "LightGBM", "scikit-learn", "SHAP", "Pandas & NumPy", "Matplotlib"],
    },
    {
      name: "Engineering & Tooling",
      items: ["Git & GitHub", "Pytest", "Playwright", "Vercel", "Firebase Auth"],
    },
  ],
};

export const startup = {
  title: "QueueFree",
  company: "QueueFree Technologies Private Limited",
  role: "Founder & CTO",
  url: "https://queuefreehealth.com/",
  thesisTitle: "Real-time hospital OPD queue infrastructure",
  problem:
    "Outpatient departments across clinics and hospitals lose hours every day to uncoordinated queues. Patients arrive without knowing when they will be seen, while receptionists and doctors rely on paper registers, manual token calling, and ad-hoc guesswork.",
  thesisBody: [
    "I started building QueueFree to give outpatient clinics a lightweight, synchronized queue layer that works without forcing patients to download an app.",
    "Patients join a doctor's live queue via a QR code or link and track their token and queue position in real time from any mobile browser. Receptionists manage check-ins and session status, doctors control token progression with optimistic UI updates, and hospital administrators oversee clinic operations.",
    "Wait-time estimation in the current queue engine is deliberately deterministic — calculated from active patients ahead and observed consultation pace — rather than marketed as AI. The MVP is deployed, and active validation with clinics is ongoing; no clinical adoption or patient volume figures are claimed ahead of live operational evidence.",
  ],
  architecture: [
    {
      step: "01 · Patient Intake",
      title: "QR / Link Browser Check-In",
      detail: "Zero app install PWA; patients join via clinic QR code and receive live token updates.",
    },
    {
      step: "02 · Atomic API",
      title: "Next.js Route Handlers",
      detail: "Input sanitization, JWT verification, and atomic Firestore commit transactions prevent double-token races.",
    },
    {
      step: "03 · Real-Time Sync",
      title: "Firestore onSnapshot + FCM / Twilio",
      detail: "Sub-second queue state propagation across Patient, Reception, Doctor, and Admin role views.",
    },
  ],
  stats: [
    { label: "Role", value: "Founder & CTO" },
    { label: "Wait Engine", value: "Deterministic (Non-AI)" },
    { label: "Stage", value: "MVP Deployed · Validation Ongoing" },
    { label: "Founded", value: "2025" },
  ],
  stack: ["Next.js", "TypeScript", "Tailwind CSS", "Firebase Firestore", "Firebase Auth", "Twilio / FCM", "PWA"],
};

export const turbofanCaseStudy = {
  id: "turbofan-rul",
  title: "Turbofan Engine Remaining Useful Life Estimation (TurbofanGuard)",
  category: "Applied ML Research · Time-Series Prognostics",
  status: "FD001 & FD003 Audited · FD002 & FD004 In Progress",
  scopeNote:
    "Estimates simulated Remaining Useful Life (cycles remaining before end-of-life) on NASA C-MAPSS run-to-failure trajectories — not exact failure-time prediction or aviation-certified airworthiness.",
  problem:
    "Aircraft turbofan engines degrade nonlinearly across operating cycles. Estimating Remaining Useful Life (RUL) from noisy multivariate gas-path sensors requires preventing temporal/engine data leakage while keeping predictions accurate as engines enter late-life wear.",
  approach:
    "Built a leakage-controlled PyTorch and gradient-boosting pipeline under a frozen Research Protocol v1.0. Every split is strictly engine-disjoint (80/20 holdout across 3 seeds and 5-fold GroupKFold CV). Feature scalers and constant-sensor filters (dropping s1, s5, s10, s16, s18, s19 on FD001) fit exclusively on training partitions. Models predict piece-wise capped RUL (cap_125) and are scored against uncapped ground-truth RUL using MAE, RMSE, R², and the asymmetric PHM08 score (early_denom = 13.0, late_denom = 10.0).",
  pipelineSteps: [
    { title: "Raw C-MAPSS", desc: "15 active sensors + 3 settings" },
    { title: "Engine-Disjoint Split", desc: "Zero unit_id overlap (CV5 + Holdout)" },
    { title: "Causal Baselining", desc: "30-cycle window + init_drift (34 ch)" },
    { title: "2-Layer PyTorch LSTM", desc: "Hidden 64, 60,993 params, AdamW" },
    { title: "Audited Evaluation", desc: "OOF N=100 draws + PHM08 + SHAP" },
  ],
  fd001Benchmarks: [
    { model: "LSTM (seq_baselined, cap_125)", rmse: 12.30, rmseStd: 0.78, mae: 9.02, r2: 0.899, phmS100: 258.7, bias: "+0.01", highlight: true },
    { model: "XGBoost (causal_temporal, cap_125)", rmse: 14.73, rmseStd: 0.95, mae: 11.15, r2: 0.853, phmS100: 355.8, bias: "-0.05", highlight: false },
    { model: "LightGBM (causal_temporal, cap_125)", rmse: 14.91, rmseStd: 1.16, mae: 11.20, r2: 0.850, phmS100: 370.0, bias: "-0.22", highlight: false },
    { model: "Random Forest (causal_temporal, cap_125)", rmse: 16.30, rmseStd: 0.96, mae: 12.18, r2: 0.821, phmS100: 477.4, bias: "+0.07", highlight: false },
    { model: "LSTM (seq_raw, cap_125)", rmse: 18.67, rmseStd: 1.03, mae: 14.22, r2: 0.765, phmS100: 770.4, bias: "-0.72", highlight: false },
    { model: "Ridge (causal_temporal, cap_125)", rmse: 19.12, rmseStd: 0.64, mae: 15.70, r2: 0.755, phmS100: 667.3, bias: "+2.88", highlight: false },
  ],
  fd003Summary: {
    rmse: "12.66 ± 1.79",
    mae: "8.99 ± 1.47",
    r2: "0.892",
    phmS100: "307.6 ± 126.7",
    cvRmse: "12.30 ± 2.28 (rul_le_145)",
  },
  lifecycleBuckets: [
    { bucket: "0–30 (Critical)", baselined: 5.05, raw: 6.48 },
    { bucket: "31–60 (Late)", baselined: 6.64, raw: 16.05 },
    { bucket: "61–100 (Mid)", baselined: 16.81, raw: 25.48 },
    { bucket: "101–125 (Cap)", baselined: 10.09, raw: 19.72 },
    { bucket: "126–145 (Test Range)", baselined: 16.08, raw: 22.48 },
    { bucket: ">145 (Early High-RUL)", baselined: 71.93, raw: 72.46 },
  ],
  shapFindings: [
    "Over 92% of Stage 1 tree attribution rests on physical gas-path sensors rather than raw cycle index (6.61%).",
    "Top sensors by |SHAP| share: s11 (Ps30: 18.07%), s4 (T50: 11.93%), s12 (phi: 8.32%), s15 (BPR: 7.00%).",
    "Adding init_drift baseline channels (32.92% SHAP share) cuts LSTM FD001 OOF RMSE from 18.67 down to 12.30.",
  ],
  limitations: [
    "cap_125 intentionally trades off accuracy above RUL > 145 (RMSE 71.93) in exchange for low critical/late-life error (RMSE 5.05–6.64).",
    "Multi-operating-condition subsets (FD002 & FD004) and official blind test-set scoring are still in progress; no unverified FD002/FD004 numbers are published yet.",
  ],
  figures: [
    {
      src: "/research/lstm-vs-stage1.png",
      title: "Stage 2A LSTM vs Stage 1 Tabular Baselines (FD001)",
      caption: "Audited FD001 comparison across OOF N=100 truncated draws and 5-fold CV.",
    },
    {
      src: "/research/lstm-trajectories.png",
      title: "Validation Engine Degradation Trajectories",
      caption: "Predicted vs true RUL trajectories for held-out validation engines under cap_125.",
    },
    {
      src: "/research/shap-attribution.png",
      title: "SHAP Physical Sensor & Transform Attribution",
      caption: "Model attribution split across physical gas-path sensors and causal baseline transforms.",
    },
    {
      src: "/research/sensor-degradation.png",
      title: "FD001 Multivariate Sensor Degradation Trends",
      caption: "Normalized sensor drift trajectories across engine operating lifecycles.",
    },
  ],
  tech: ["Python", "PyTorch (LSTM)", "XGBoost", "LightGBM", "SHAP", "Pandas / NumPy", "Pytest"],
  github: "https://github.com/ASHIQ-003",
};

export const projects = [
  {
    id: "ai-security",
    title: "Web Application Firewall & Security Monitor",
    category: "Backend Engineering · Application Security",
    status: "Deployed Demo",
    problem:
      "Raw HTTP logs rarely highlight active multi-stage threats. A security monitor needs inline request inspection, structured persistence, and clear analyst context.",
    description:
      "A Flask-based Web Application Firewall and Security Operations Center (SOC) prototype using @before_request middleware to inspect live HTTP requests against multi-signal regex rules across 9 attack categories, persist security events to PostgreSQL, isolate tenants via API keys, and surface activity on a real-time dashboard.",
    contribution:
      "Designed and implemented the Flask inspection middleware, multi-signal scoring pipeline, API-key authentication layer, PostgreSQL event logging, and monitoring UI integration.",
    details: [
      "Inline HTTP @before_request inspection pipeline",
      "Multi-signal regex scoring across 9 attack categories",
      "API-key authentication and tenant isolation",
      "PostgreSQL event persistence & SOC dashboard",
    ],
    tech: ["Python", "Flask", "PostgreSQL", "Supabase", "REST APIs"],
    demo: "https://aisecuritysystem.vercel.app/",
    repo: "https://github.com/ASHIQ-003/ai_security_system",
    imageSrc: "/AI Security SOC WAF-preview.png",
  },
  {
    id: "ai-os",
    title: "AI OS Interface",
    category: "Frontend Engineering · Systems UI Experiment",
    status: "Deployed Demo",
    problem:
      "Most AI tools trap structured workflows inside a single chat thread instead of giving users spatial, composable panels.",
    description:
      "A frontend and systems-interface experiment built with React, Vite, and Tailwind CSS exploring window-inspired panels, interactive workflows, and keyboard-first navigation. This is strictly a web interface experiment, not an actual operating system.",
    contribution:
      "Designed and built the composable frontend architecture, state transitions, and responsive layout.",
    details: [
      "Frontend-only systems-interface experiment",
      "Composable React UI panels and transitions",
      "Responsive layout deployed on Vercel",
    ],
    tech: ["React", "Vite", "Tailwind CSS", "JavaScript"],
    demo: "https://ai-os-ui.vercel.app",
    repo: "https://github.com/ASHIQ-003/ai-os",
    imageSrc: "/ai-os-preview.png",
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
    title: "Founder & CTO — QueueFree Technologies Private Limited",
    period: "2025 – Present",
    detail:
      "Founded QueueFree and lead architecture, backend APIs, frontend web app, database schema, and cloud deployment for a real-time hospital OPD queue management platform.",
  },
  {
    title: "Independent Software & Applied ML Builder",
    period: "2025 – Present",
    detail:
      "Built TurbofanGuard (leakage-controlled C-MAPSS RUL estimation research), a Flask WAF & SOC monitor, and frontend systems experiments with emphasis on reproducibility and clean engineering.",
  },
];

export const buildingTowards = [
  "QueueFree — strengthen core OPD clinic workflows and complete live pilot validation with clinics.",
  "TurbofanGuard — finish and audit FD002 & FD004 multi-condition experiments before publishing final cross-dataset benchmarks.",
  "Engineering craft — expand automated testing, reproducible experiment logging, and clean technical documentation.",
];

export const certificates = [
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
  {
    id: "forage-cba",
    title: "Commonwealth Bank — Tech Explorer Job Simulation",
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
    title: "Deloitte Australia — Data Analytics Job Simulation",
    issuer: "Forage",
    date: "Feb 2026",
    credentialId: "bTxMxJX8oqkXbJcBZ",
    category: "Data",
    verifyUrl: "https://www.theforage.com/certificates/bTxMxJX8oqkXbJcBZ",
  },
  {
    id: "forage-mastercard",
    title: "Mastercard — Advisors & Consulting Services Job Simulation",
    issuer: "Forage",
    date: "Feb 2026",
    credentialId: "Czgeg2DwdndLthoKj",
    category: "Data",
    verifyUrl: "https://www.theforage.com/certificates/Czgeg2DwdndLthoKj",
  },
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
  {
    id: "canva-essentials",
    title: "Canva Essentials",
    issuer: "Canva",
    date: "Feb 2026",
    credentialId: "4e433b",
    category: "Other",
    verifyUrl: "https://www.canva.com/certifications/verify/4e433b",
  },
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
  { href: "#startup", label: "QueueFree", id: "startup" },
  { href: "#projects", label: "Work & ML", id: "projects" },
  { href: "#about", label: "About", id: "about" },
  { href: "#stack", label: "Capabilities", id: "stack" },
  { href: "#experience", label: "Journey", id: "experience" },
  { href: "#contact", label: "Contact", id: "contact" },
];

export const testimonials = [];

export const navSpyIds = navLinks.map((l) => l.id);