export type ProjectCategory = "Full-Stack & AI" | "Web Applications" | "Learning Lab";

export type ProjectStatus =
  | "Completed & Live"
  | "Educational Demo"
  | "Prototype / MVP"
  | "Local Prototype"
  | "Planning Assignment";

export interface ProjectItem {
  slug: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  hosting: string;
  liveUrl?: string;
  repoUrl?: string;
  stack: string[];
  summary: string;
  problem: string;
  whatILearned: string[];
  features: string[];
  challengesAndFixes: string;
  aiWorkflow: string;
  testingAndDeployment: string;
  myContribution: string;
  gradient: string;
  image?: string;
}

export const PROFILE = {
  name: "Esha Amir Choudhary",
  monogram: "EAC",
  location: "Pakistan",
  email: "choudharyeshaamir@gmail.com",
  portfolioUrl: "https://esha-portfolio-orpin.vercel.app",
  positioning: "Aspiring AI Developer | Vibe Coder | AI Agent Learner",
  intro:
    "Hi, I'm Esha Amir Choudhary. I'm an aspiring AI developer exploring the world of AI-powered applications, modern web development, and intelligent tools. I enjoy turning ideas into practical digital experiences using AI-assisted development and continuously improving my technical skills through hands-on projects.",
  githubUrl: "https://github.com/aamirsaleem5632-ux",
  githubHandle: "aamirsaleem5632-ux",
  linkedinUrl: "https://www.linkedin.com/in/aamir-saleem-1b8793436/",
};

export const VERCEL_DEPLOYMENTS = [
  { name: "Personal Portfolio", url: "https://esha-portfolio-orpin.vercel.app" },
  { name: "StateEra", url: "https://stateera.vercel.app" },
  { name: "ThreatGuard AI", url: "https://threat-guard-ai-zeta.vercel.app" },
  { name: "OptiFinance", url: "https://autonomus-business-finance.vercel.app" },
  { name: "Draftroom", url: "https://draftroom-plum.vercel.app" },
  { name: "CampusCare", url: "https://campuscare-system.vercel.app" },
] as const;

export const NETLIFY_DEPLOYMENTS = [
  { name: "Crave", url: "https://tranquil-fox-b24dec.netlify.app" },
  { name: "CYVNATA", url: "https://cyvnata.netlify.app" },
  { name: "SafarGo", url: "https://safargo-booking-website.netlify.app" },
  { name: "Personal Expense Tracker", url: "https://phenomenal-puppy-90262a.netlify.app" },
  { name: "BiteDash", url: "https://bitedash-food-delivery.netlify.app" },
  { name: "Kabab & Crispy", url: "https://kabab-and-crispy-mvp.netlify.app" },
] as const;

export interface SkillGroup {
  title: string;
  tier: string;
  description: string;
  items: { name: string; note: string }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Modern Web & Frontend",
    tier: "Hands-on Project Experience",
    description:
      "Built and deployed multiple responsive web applications using component-based architectures and clean styling.",
    items: [
      { name: "Next.js (App Router)", note: "Built multi-route apps with SSR & API routes" },
      { name: "React & TypeScript", note: "Interactive UI state, forms, and typed components" },
      { name: "Tailwind CSS", note: "Responsive layouts, dark themes, and design systems" },
      { name: "HTML5, CSS3 & JavaScript", note: "Semantic markup, DOM state, and vanilla web apps" },
    ],
  },
  {
    title: "AI-Assisted & Vibe Coding",
    tier: "Core Workflow Practice",
    description:
      "Using structured planning, context files, and iterative AI collaboration to build, debug, and ship real software.",
    items: [
      { name: "Context Engineering", note: "Writing AGENT.md and CLAUDE.md project specs" },
      { name: "Prompt Engineering", note: "Structuring clear tasks, constraints, and edge cases" },
      { name: "Cursor & Claude Code", note: "AI-assisted implementation, refactoring, and debugging" },
      { name: "Scaffold Method", note: "Breaking product ideas into structured build phases" },
    ],
  },
  {
    title: "AI, Backend & Data",
    tier: "Exploring & Learning with AI Assistance",
    description:
      "Gaining practical exposure to backend APIs, databases, and local LLM tooling across course and personal builds.",
    items: [
      { name: "Python & Ollama", note: "Built a local Qwen 2.5 3B CLI chatbot prototype" },
      { name: "Supabase & PostgreSQL", note: "Auth, RLS policies, and schema integration in demos" },
      { name: "Node.js, Express & NestJS", note: "REST endpoints, health checks, and simulated mode" },
      { name: "AI Agent Concepts", note: "Exploring tool-calling, workflows, and multi-agent ideas" },
    ],
  },
  {
    title: "Version Control, QA & Deployment",
    tier: "Hands-on Delivery Workflow",
    description:
      "Managing repositories, running build/test checks, fixing responsive bugs, and verifying live deployments.",
    items: [
      { name: "Git & GitHub", note: "Branching, commits, and maintaining public repositories" },
      { name: "Vercel & Netlify", note: "Deploying Next.js, Vite, and static web apps" },
      { name: "Testing & QA", note: "Running unit tests, TypeScript checks, and browser audits" },
      { name: "Responsive Debugging", note: "Fixing mobile overflow, contrast, and navbar issues" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "stateera",
    title: "StateEra",
    tagline: "Educational Fractional Real Estate & Rental Yield Platform Demo",
    category: "Full-Stack & AI",
    status: "Educational Demo",
    featured: true,
    hosting: "Vercel + Railway + Supabase",
    liveUrl: "https://stateera.vercel.app",
    repoUrl: "https://github.com/aamirsaleem5632-ux/stateera",
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS", "Express", "Supabase", "Framer Motion"],
    summary:
      "An educational real-estate and rental-yield platform demonstration using fictional property and wallet data to model multi-role workflows (Investor, Manager, Tenant, Admin) alongside an AI assistant.",
    problem:
      "Understanding how real-estate investment platforms structure role-based dashboards, portfolio simulation, and database security without involving real money.",
    whatILearned: [
      "Structuring role-based access and PostgreSQL Row-Level Security (RLS) concepts.",
      "Building responsive multi-page Next.js App Router interfaces with bilingual support.",
      "Running automated verification scripts (60/60 passing scenarios) before deployment.",
    ],
    features: [
      "Interactive property explorer, yield simulator, and fictional practice wallet.",
      "Four-role operational model (Investor, Property Manager, Tenant, Admin) with demo mode.",
      "Built-in Ask StateEra AI assistant drawer for guided platform exploration.",
      "Educational disclaimers clearly marking all financial figures as demonstration data.",
    ],
    challengesAndFixes:
      "Identified and fixed a mobile viewport overflow on the floating Ask StateEra AI drawer so it fits cleanly inside 375px screens without horizontal clipping.",
    aiWorkflow:
      "Used AI-assisted development to iterate on components, write comprehensive security and UI verification scenarios, and refine responsive layouts.",
    testingAndDeployment:
      "Verified with Next.js production build, 60/60 automated verification checks, and live browser testing on Vercel.",
    myContribution:
      "Designed the concept, guided feature implementation with AI-assisted workflows, tested multi-role flows, and verified production deployments.",
    gradient: "from-pink-500/20 via-rose-500/10 to-zinc-900",
    image: "/projects/stateera.png",
  },
  {
    slug: "threatguard-ai",
    title: "ThreatGuard AI",
    tagline: "Autonomous AI Cybersecurity & Threat Intelligence Platform",
    category: "Full-Stack & AI",
    status: "Completed & Live",
    featured: true,
    hosting: "Vercel",
    liveUrl: "https://threat-guard-ai-zeta.vercel.app",
    repoUrl: "https://github.com/aamirsaleem5632-ux/ThreatGuard-AI",
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Three.js", "FastAPI", "Python"],
    summary:
      "A multi-page cybersecurity and SOC operations platform showcasing 12 security domains, interactive threat intelligence views, and multi-language support.",
    problem:
      "Presenting complex cybersecurity domainsâ€”from Threat Intelligence and SOC Operations to AI Agent Securityâ€”in a unified, approachable interface.",
    whatILearned: [
      "Organizing a large multi-route Next.js application with shared AppShell navigation.",
      "Handling responsive navigation patterns across desktop (1280px) and mobile (375px) viewports.",
      "Connecting frontend TypeScript interfaces to FastAPI backend structures.",
    ],
    features: [
      "12 dedicated cybersecurity domain views and architecture overview pages.",
      "Multi-language selector and interactive SOC command center preview.",
      "Responsive navigation with mobile drawer menu and keyboard-accessible controls.",
    ],
    challengesAndFixes:
      "Resolved desktop navbar link wrapping at 1280px and added a responsive mobile hamburger drawer so mobile users can navigate cleanly without horizontal overflow.",
    aiWorkflow:
      "Built collaboratively using AI-assisted coding to scaffold domain pages, localization dictionaries, and responsive layout fixes.",
    testingAndDeployment:
      "Verified Next.js production build and live browser rendering across desktop and mobile viewports on Vercel.",
    myContribution:
      "Collaborated on architecture, UI implementation, responsive debugging, and live Vercel deployment verification.",
    gradient: "from-fuchsia-500/20 via-purple-500/10 to-zinc-900",
    image: "/projects/threatguard-ai.png",
  },
  {
    slug: "optifinance",
    title: "OptiFinance",
    tagline: "Autonomous Business Finance & Ledger Dashboard",
    category: "Full-Stack & AI",
    status: "Completed & Live",
    featured: true,
    hosting: "Vercel",
    liveUrl: "https://autonomus-business-finance.vercel.app",
    repoUrl: "https://github.com/aamirsaleem5632-ux/autonomus-business-finance",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "NestJS", "Prisma", "Vitest"],
    summary:
      "A business finance dashboard with cashflow visualization, general journal ledger filtering, AI agent insights, and a resilient simulated demo mode.",
    problem:
      "Giving small teams a clean financial overview with cashflow trends and transaction filtering that remains testable even without a live database.",
    whatILearned: [
      "Separating frontend API clients with clean simulated fallbacks for static demo hosting.",
      "Fixing light/dark theme contrast accessibility issues and SVG chart label spacing.",
      "Running Vitest backend unit tests (17/17 passing) alongside Vite production builds.",
    ],
    features: [
      "Interactive Cashflow trend chart with timeframe switching (Week, 30d, 90d, 12m).",
      "General journal transaction table with inbound/outbound direction filters.",
      "Dark and Light theme toggle plus simulated demo mode for live Vercel previews.",
    ],
    challengesAndFixes:
      "Fixed low-contrast metric numbers in Light Mode, spaced out 90-day chart x-axis labels to prevent overlap, and added a clean Vercel demo-mode health fallback.",
    aiWorkflow:
      "Used structured TypeScript and Vitest workflows with AI assistance to build both NestJS endpoints and the React dashboard.",
    testingAndDeployment:
      "Passed NestJS + Vite production builds, 17/17 Vitest backend tests, and live browser QA on Vercel.",
    myContribution:
      "Directed UI/UX design, tested light/dark themes and chart states, and verified production deployment.",
    gradient: "from-amber-400/20 via-pink-500/10 to-zinc-900",
    image: "/projects/optifinance.png",
  },
  {
    slug: "draftroom",
    title: "Draftroom",
    tagline: "AI Legal Document Drafting Assistant",
    category: "Full-Stack & AI",
    status: "Prototype / MVP",
    featured: true,
    hosting: "Vercel",
    liveUrl: "https://draftroom-plum.vercel.app",
    repoUrl: "https://github.com/aamirsaleem5632-ux/draftroom",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "App Router API"],
    summary:
      "A SaaS legal assistant prototype built during the Saylani Vibe Engineering course for drafting structured NDAs, service agreements, and business letters.",
    problem:
      "Simplifying how founders and students draft standard legal templates through guided form inputs and live character counters.",
    whatILearned: [
      "Using Next.js dynamic routes (/draft/[type]) with generateStaticParams.",
      "Building clean, distraction-free document drafting forms with live validation.",
    ],
    features: [
      "Dashboard with template cards for NDA, Service Agreement, and Business Letter.",
      "Dynamic drafting workspace with structured fields and character counters.",
      "Server-side /api/draft endpoint for document generation.",
    ],
    challengesAndFixes:
      "Ensured all dynamic template routes pre-render cleanly and tested form interactions across desktop and mobile viewports.",
    aiWorkflow:
      "Developed as a structured course project using Context Engineering and iterative AI-assisted refinement.",
    testingAndDeployment:
      "Verified Next.js typecheck, production build, and live navigation on Vercel.",
    myContribution:
      "Built and tested the template dashboard, drafting forms, and Vercel deployment.",
    gradient: "from-pink-400/20 via-indigo-500/10 to-zinc-900",
    image: "/projects/draftroom.png",
  },
  {
    slug: "campuscare",
    title: "CampusCare",
    tagline: "AI-Assisted Campus Complaint Management System",
    category: "Full-Stack & AI",
    status: "Completed & Live",
    featured: true,
    hosting: "Vercel",
    liveUrl: "https://campuscare-system.vercel.app",
    repoUrl: "https://github.com/aamirsaleem5632-ux/campuscare-system",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "API Routes"],
    summary:
      "An electronic campus complaint management system allowing students to submit, categorize, and track campus issues with an administrative portal.",
    problem:
      "Replacing manual campus complaint paperwork with a transparent digital submission and status-tracking workflow.",
    whatILearned: [
      "Designing multi-route Next.js forms (/submit, /track, /admin/login) with API routes.",
      "Structuring AI suggestion endpoints (/api/ai/suggest) for issue categorization.",
    ],
    features: [
      "Student complaint submission form (/submit) and live ticket tracking (/track).",
      "Admin login and complaint management API endpoints.",
      "Responsive navigation with mobile hamburger menu and zero horizontal overflow.",
    ],
    challengesAndFixes:
      "Validated responsive form layouts on 375px mobile screens and verified clean production builds.",
    aiWorkflow:
      "Planned and built using structured AI-assisted coding and incremental route testing.",
    testingAndDeployment:
      "Verified Next.js production build and live browser checks on Vercel.",
    myContribution:
      "Implemented the complaint submission/tracking flows and verified live deployment.",
    gradient: "from-emerald-400/20 via-pink-500/10 to-zinc-900",
    image: "/projects/campuscare.png",
  },
  {
    slug: "safargo",
    title: "SafarGo",
    tagline: "Hotel Booking & Reservation Web Application",
    category: "Web Applications",
    status: "Completed & Live",
    featured: true,
    hosting: "Netlify",
    liveUrl: "https://safargo-booking-website.netlify.app",
    repoUrl: "https://github.com/aamirsaleem5632-ux/hotel-booking-website",
    stack: ["HTML5", "CSS3", "Vanilla JavaScript", "Hash Routing", "Supabase Schema"],
    summary:
      "A warm, editorial hotel booking web app built with Claude Code featuring city search, hotel detail views, dynamic night pricing, and booking confirmation.",
    problem:
      "Creating a fast, framework-free hotel booking experience with clean hash routing and demo persistence.",
    whatILearned: [
      "Implementing client-side hash routing (#/hotels, #/hotel/:id, #/book/:id, #/confirm/:ref) in vanilla JS.",
      "Using CLAUDE.md specifications to keep AI-assisted code disciplined and XSS-safe.",
    ],
    features: [
      "Destination search, hotel listing cards, and detailed room breakdown.",
      "Dynamic booking calculator computing multi-night totals (e.g. PKR pricing).",
      "Instant booking confirmation reference with localStorage demo mode.",
    ],
    challengesAndFixes:
      "Followed strict escaping rules for user inputs and verified responsive stacking at 375px, 768px, and 1280px.",
    aiWorkflow:
      "Built using Claude Code guided by a concise CLAUDE.md architecture and brand specification.",
    testingAndDeployment:
      "Tested end-to-end search-to-confirm booking flow in the browser on Netlify.",
    myContribution:
      "Authored the project spec, guided implementation with Claude Code, and verified live Netlify deployment.",
    gradient: "from-amber-500/20 via-rose-500/10 to-zinc-900",
    image: "/projects/safargo.png",
  },
  {
    slug: "kabab-and-crispy",
    title: "Kabab & Crispy",
    tagline: "Commercial Restaurant Ordering MVP",
    category: "Web Applications",
    status: "Prototype / MVP",
    featured: true,
    hosting: "Vercel & Netlify",
    liveUrl: "https://kabab-and-crispy-mvp.vercel.app",
    repoUrl: "https://github.com/aamirsaleem5632-ux/kabab-and-crispy-mvp",
    stack: ["HTML5", "CSS3", "JavaScript", "localStorage"],
    summary:
      "A commercial MVP restaurant ordering site for Pakistani fast food featuring category filters, slide-over cart drawer, and Cash-on-Delivery checkout.",
    problem:
      "Providing local restaurants with a lightweight, zero-backend ordering interface that calculates subtotals and delivery fees cleanly.",
    whatILearned: [
      "Building interactive cart drawers, quantity controls, and toast notifications in vanilla JS.",
      "Polishing mobile header spacing and singular/plural UI copy.",
    ],
    features: [
      "Category filtering (All Items, Burgers, Drinks) and combo deal quick-add.",
      "Slide-over cart drawer with live subtotal and free-delivery threshold logic.",
      "Persistent cart state via localStorage.",
    ],
    challengesAndFixes:
      "Fixed mobile header brand wrapping at 375px and corrected singular '1 item' vs 'items' cart label pluralization.",
    aiWorkflow:
      "Iterated rapidly using AI-assisted MVP workflows from Saylani's Commercial MVP module.",
    testingAndDeployment:
      "Verified interactive cart, filters, and responsive layout live on Vercel and Netlify.",
    myContribution:
      "Designed the MVP flow, implemented menu/cart interactions, and fixed mobile header polish.",
    gradient: "from-orange-500/20 via-pink-500/10 to-zinc-900",
    image: "/projects/kabab-and-crispy.png",
  },
  {
    slug: "cyvnata",
    title: "CYVNATA",
    tagline: "Cybersecurity & Digital Risk Services Website",
    category: "Web Applications",
    status: "Completed & Live",
    featured: true,
    hosting: "Netlify",
    liveUrl: "https://cyvnata.netlify.app",
    repoUrl: "https://github.com/aamirsaleem5632-ux/cyvnata-cybersecurity",
    stack: ["HTML5", "CSS3", "JavaScript", "AGENT.md Spec"],
    summary:
      "A service-based cybersecurity website featuring interactive solution tabs, scroll-reveal animations, and a validated consultation request form.",
    problem:
      "Communicating cybersecurity services clearly to small and medium businesses without overwhelming technical jargon.",
    whatILearned: [
      "Translating a detailed AGENT.md specification into a cohesive multi-section site.",
      "Debugging CSS positioning overlaps and intermediate tablet navbar breakpoints.",
    ],
    features: [
      "Interactive solution category tabs and structured 5-step security process.",
      "Consultation request form with client-side validation and confirmation feedback.",
      "Reduced-motion support for scroll-reveal animations.",
    ],
    challengesAndFixes:
      "Fixed hero signal label overlap with the vertical caption on desktop and adjusted the mobile menu breakpoint to prevent navbar crowding at tablet widths.",
    aiWorkflow:
      "Built from a comprehensive AGENT.md context specification using AI-assisted frontend development.",
    testingAndDeployment:
      "Verified form validation, tab switching, and responsive layouts on Netlify.",
    myContribution:
      "Created the AGENT.md spec, oversaw UI implementation, and resolved responsive CSS issues.",
    gradient: "from-lime-400/15 via-emerald-500/10 to-zinc-900",
    image: "/projects/cyvnata.png",
  },
  {
    slug: "crave-food-delivery",
    title: "Crave",
    tagline: "Warm Editorial Food Delivery Web App",
    category: "Web Applications",
    status: "Completed & Live",
    featured: false,
    hosting: "Netlify",
    liveUrl: "https://tranquil-fox-b24dec.netlify.app",
    repoUrl: "https://github.com/aamirsaleem5632-ux/food-delivery-website",
    stack: ["HTML5", "CSS3", "JavaScript"],
    summary:
      "A food delivery storefront with menu cards, live cart quantity controls, free-delivery calculation, and delivery form validation.",
    problem:
      "Practicing clean editorial typography, warm color palettes, and accessible checkout validation in vanilla HTML/CSS/JS.",
    whatILearned: [
      "Pairing Fraunces and DM Sans typography with responsive CSS Grid layouts.",
      "Fixing mobile button alignment and copy details through live QA.",
    ],
    features: [
      "Interactive menu grid with add-to-cart and live item counters.",
      "Inline cart summary and validated delivery checkout form.",
    ],
    challengesAndFixes:
      "Corrected a hero heading typo and fixed the mobile Menu toggle button height.",
    aiWorkflow:
      "Built with AI-assisted styling and iterative browser QA.",
    testingAndDeployment:
      "Verified cart math, form validation, and mobile responsiveness on Netlify.",
    myContribution:
      "Built the storefront, tested checkout validation, and pushed responsive fixes.",
    gradient: "from-red-500/20 via-pink-500/10 to-zinc-900",
    image: "/projects/crave-food-delivery.png",
  },
  {
    slug: "bitedash",
    title: "BiteDash",
    tagline: "Fast Food Delivery Interface",
    category: "Web Applications",
    status: "Completed & Live",
    featured: false,
    hosting: "Netlify",
    liveUrl: "https://bitedash-food-delivery.netlify.app",
    stack: ["HTML5", "CSS3", "JavaScript"],
    summary:
      "A clean food delivery web interface with instant cart updates, quantity controls, and HTML5 order form validation.",
    problem:
      "Building a straightforward, responsive food ordering layout focused on speed and clarity.",
    whatILearned: [
      "Managing dynamic cart badges and subtotals cleanly in vanilla JavaScript.",
      "Verifying single-column mobile stacking with zero horizontal overflow.",
    ],
    features: [
      "Instant Add to Cart with live Cart badge and subtotal calculation.",
      "Native HTML5 form validation on the Place Order workflow.",
    ],
    challengesAndFixes:
      "Verified clean single-column mobile layout and zero console/network errors on Netlify.",
    aiWorkflow:
      "Developed using AI-assisted prototyping and browser verification.",
    testingAndDeployment:
      "Tested live on Netlify across desktop and 375px mobile viewports.",
    myContribution:
      "Built and verified the ordering flow and live Netlify deployment.",
    gradient: "from-rose-500/20 via-orange-500/10 to-zinc-900",
    image: "/projects/bitedash.png",
  },
  {
    slug: "personal-expense-tracker",
    title: "Personal Expense Tracker",
    tagline: "Client-Side Expense Management App",
    category: "Web Applications",
    status: "Completed & Live",
    featured: false,
    hosting: "Netlify",
    liveUrl: "https://phenomenal-puppy-90262a.netlify.app",
    repoUrl: "https://github.com/aamirsaleem5632-ux/personal-expense-tracker",
    stack: ["HTML5", "CSS3", "JavaScript"],
    summary:
      "A crisp expense tracker supporting entry validation, category tagging, inline editing, deletion, and instant total calculation.",
    problem:
      "Helping users log daily expenses with immediate validation feedback and zero setup.",
    whatILearned: [
      "Implementing clean CRUD state updates and inline form validation messages.",
      "Ensuring 375px mobile forms remain ergonomic and overflow-free.",
    ],
    features: [
      "Field-level validation for title, amount, and category.",
      "Live total calculation, entry counter, Edit and Delete actions.",
    ],
    challengesAndFixes:
      "Tested edge cases for empty submissions and verified clean mobile rendering.",
    aiWorkflow:
      "Built with AI-assisted JavaScript state management and manual QA.",
    testingAndDeployment:
      "Verified live on Netlify with zero console or network errors.",
    myContribution:
      "Implemented expense CRUD interactions and verified live deployment.",
    gradient: "from-pink-500/20 via-violet-500/10 to-zinc-900",
    image: "/projects/personal-expense-tracker.png",
  },
  // Learning Lab / Prototypes & Concepts
  {
    slug: "qwen-local-chatbot",
    title: "Qwen Local Chatbot",
    tagline: "Python CLI Chatbot Powered by Local Ollama",
    category: "Learning Lab",
    status: "Local Prototype",
    featured: false,
    hosting: "Local Python + Ollama",
    stack: ["Python", "Ollama", "Qwen 2.5 3B"],
    summary:
      "A beginner-friendly Python CLI chatbot connecting to a local Ollama server running the Qwen 2.5 3B model with graceful offline error handling.",
    problem:
      "Learning how to run and query open-weight LLMs locally without relying on paid cloud APIs.",
    whatILearned: [
      "Connecting Python scripts to Ollama's local HTTP client (localhost:11434).",
      "Handling connection errors and keyboard interrupts gracefully in CLI apps.",
    ],
    features: [
      "Interactive terminal chat loop using Qwen 2.5 3B via Ollama.",
      "Clear error guidance when Ollama or the model is not running.",
    ],
    challengesAndFixes:
      "Kept as a local CLI prototype since it requires a local Ollama runtime rather than a public web server.",
    aiWorkflow:
      "Built while exploring local LLM tooling and Python fundamentals.",
    testingAndDeployment:
      "Local Python script verified with requirements.txt and Ollama client.",
    myContribution:
      "Built and documented the local Python + Ollama chatbot prototype.",
    gradient: "from-sky-500/20 via-pink-500/10 to-zinc-900",
  },
  {
    slug: "ai-project-manager",
    title: "AI Project Manager",
    tagline: "Task & Sprint Tracker with Automated Unit Tests",
    category: "Learning Lab",
    status: "Local Prototype",
    featured: false,
    hosting: "GitHub Repository",
    repoUrl: "https://github.com/aamirsaleem5632-ux/ai-project-manager",
    stack: ["HTML5", "CSS3", "JavaScript", "Node.js Tests", "SKILL.md"],
    summary:
      "A client-side project task manager paired with a 23-case Node.js unit test suite covering validation, search, filtering, and storage resilience.",
    problem:
      "Practicing defensive data persistence and automated unit testing in vanilla JavaScript.",
    whatILearned: [
      "Writing 23 unit tests covering invalid dates, storage failures, and search filtering.",
      "Separating pure store logic (task-store.js) from DOM rendering.",
    ],
    features: [
      "Task creation, status filtering, priority validation, and case-insensitive search.",
      "23 passing unit tests in tests.js.",
    ],
    challengesAndFixes:
      "All 23 unit tests in tests.js pass cleanly; kept in Learning Lab as a local/GitHub prototype.",
    aiWorkflow:
      "Used SKILL.md and .mcp.json context alongside AI-assisted test generation.",
    testingAndDeployment:
      "Verified 23/23 passing tests via Node.js.",
    myContribution:
      "Developed the task store, test suite, and UI.",
    gradient: "from-indigo-500/20 via-pink-500/10 to-zinc-900",
  },
  {
    slug: "kanban-task-manager",
    title: "Kanban Task Manager",
    tagline: "React & Tailwind Kanban Board Prototype",
    category: "Learning Lab",
    status: "Local Prototype",
    featured: false,
    hosting: "Local Vite Build",
    stack: ["React 19", "Vite", "Tailwind CSS", "Lucide Icons", "Oxlint"],
    summary:
      "A Kanban board application built during the Saylani Vibe Engineering course to practice React state and board column workflows.",
    problem:
      "Exploring drag-free and interactive task status management in modern React.",
    whatILearned: [
      "Building responsive board layouts with React 19, Vite, and Tailwind CSS.",
      "Using fast linters like oxlint during development.",
    ],
    features: [
      "Multi-column Kanban task organization.",
      "Clean production Vite build.",
    ],
    challengesAndFixes:
      "Verified production Vite build; kept in Learning Lab as a course prototype.",
    aiWorkflow:
      "Built during the Kanban App module of the Saylani Vibe Engineering course.",
    testingAndDeployment:
      "Verified local Vite production build.",
    myContribution:
      "Implemented the Kanban board UI and tested production build.",
    gradient: "from-pink-500/20 via-purple-500/10 to-zinc-900",
  },
  {
    slug: "servicehub-assignment",
    title: "ServiceHub",
    tagline: "Context Engineering & Scaffold Method Architecture Plan",
    category: "Learning Lab",
    status: "Planning Assignment",
    featured: false,
    hosting: "Planning Spec (AGENT.md)",
    stack: ["Context Engineering", "AGENT.md", "Scaffold Method"],
    summary:
      "A structured project-planning and Context Engineering assignment defining goals, target users, and service-request flows in AGENT.md before coding.",
    problem:
      "Learning how to design clear, unambiguous AI agent specifications before writing application code.",
    whatILearned: [
      "Defining user journeys, constraints, and scope in an AGENT.md specification.",
      "Separating planning architecture from implementation.",
    ],
    features: [
      "Complete AGENT.md specification covering service discovery and request workflows.",
    ],
    challengesAndFixes:
      "Explicitly classified as a planning assignment rather than a coded product.",
    aiWorkflow:
      "Applied Scaffold Method and Context Engineering principles.",
    testingAndDeployment:
      "Reviewed specification completeness.",
    myContribution:
      "Authored the ServiceHub AGENT.md project plan.",
    gradient: "from-zinc-700/40 via-pink-500/10 to-zinc-900",
  },
];

export const LEARNING_JOURNEY = {
  program: "Vibe Engineering with AI Agents",
  organization: "Saylani",
  instructor: "Miss Afsah Farooqui",
  completedCount: 10,
  totalCount: 16,
  completedTopics: [
    "Orientation & Eight Levels of AI Coding",
    "LLM Fundamentals",
    "Context Engineering Fundamentals",
    "AI Digital Twin Workshop",
    "Cursor in Depth & YOLO Mode",
    "Kanban App",
    "Exploring AI Coding Alternatives",
    "Shipping a Commercial MVP",
    "Claude Code Mechanics",
    "SaaS Legal Assistant (Draftroom)",
  ],
  upcomingTopics: [
    "MCP (Model Context Protocol), Skills & Plugins",
    "Integrations & Jira/GitHub Workflows",
    "Multi-Agent Systems & Sub-Agents",
    "Hooks, Sandboxes & Orchestration Frameworks",
    "Trading Workstation",
    "Capstone Review",
  ],
};

export const EDUCATION = [
  {
    level: "Intermediate",
    status: "Completed",
    note: "Foundational academic studies completed prior to focusing on AI-assisted software development and web engineering.",
  },
];

