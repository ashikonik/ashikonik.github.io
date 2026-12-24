const profile = {
  name: "Md Ashik Uz Zaman",
  shortName: "Ashik Uz Zaman",
  initials: "AZ",
  email: "ashikonik052@gmail.com",
  phone: "+880 1533103481",
  location: "Dhaka, Bangladesh",
  university: "East West University",
  degree: "B.Sc. in Computer Science and Engineering",
  cgpa: "3.60 / 4.00",
  credits: 117,
  expectedGraduation: "May 2027",
  researchGroup: "DHMAINetRG — East West University",
  supervisor: "Dr. Hasan Mahmood Aminul Islam, Dept. of CSE",
  bio: "CS researcher and developer at East West University (Dhaka), and research assistant at DHMAINetRG working on Computer Networks and Network Protocols. My work on Internet-of-Vehicles simulation in the ONE Simulator, a context-aware partial-reliable IoT transport protocol (PRIoTP), and IoT network anomaly analysis has produced five published IEEE and ACM conference papers (NSysS '26, DCOSS-IoT 2026, QPAIN 2026, ICCIT 2025). I also build production software and developer tooling — a self-hostable collaborative LaTeX workspace, a RAG-based laptop recommender, a patient-owned medical-records platform, a full-stack e-commerce stack, and open-source MCP servers.",
  links: {
    github: "https://github.com/ashikonik",
    linkedin: "https://www.linkedin.com/in/ashikonik",
    googleScholar: "https://scholar.google.com/citations?user=6up31n8AAAAJ&hl=en",
    orcid: "https://orcid.org/0009-0008-1047-4361",
    credly: "https://www.credly.com/users/md-ashik-uz-zaman",
    website: "https://ashikonik.github.io",
    email: "mailto:ashikonik052@gmail.com",
  },
};

const projects = [
  {
    slug: "freelatex",
    title: "freeLatex — Collaborative Self-Hostable LaTeX Workspace",
    category: "software",
    year: 2026,
    featured: true,
    github: "https://github.com/ashikonik/freeLatex",
    tech: [
      "React 19",
      "TypeScript",
      "CodeMirror 6",
      "Yjs",
      "Fastify",
      "Tectonic",
      "PDF.js",
      "Drizzle ORM",
      "SQLite",
      "Docker",
    ],
    summary:
      "A portable, self-hostable Overleaf-style collaborative LaTeX workspace with real-time CRDT multi-file editing, live PDF preview, bidirectional SyncTeX, dual-mode API key auth, and BYOK AI error fixing.",
    problem:
      "Academic writers and research labs often hit paywalls on collaborative LaTeX editors (collaborator limits, compile timeouts, and AI add-ons) while heavy self-hosted alternatives are painful to deploy on free-tier infrastructure.",
    approach:
      "Built a split client-server workspace: a React 19 + CodeMirror 6 + PDF.js frontend synced via Yjs WebSockets on top of a Fastify + TypeScript + SQLite (Drizzle ORM) backend with Tectonic and BusyTeX compilation. Implemented bidirectional SyncTeX (source-to-PDF and double-click PDF-to-source jump), single-host and multi-tenant API-key auth modes, link sharing, and a BYOK AI assistant (Gemini, OpenAI, Anthropic) for one-click compile-error patches.",
    outcome:
      "Shipped as an open-source workspace with multi-stage Docker packaging and free-tier deployment guides so researchers and small labs can self-host full Overleaf-grade collaboration.",
    highlights: [
      "Real-time collaborative editing powered by Yjs CRDTs and CodeMirror 6",
      "Bidirectional SyncTeX linking between LaTeX source lines and rendered PDF",
      "Dual-mode backend: single-host private key or multi-tenant user API keys",
      "BYOK AI assistant for one-click LaTeX compilation fixes with visual diff preview",
    ],
  },
  {
    slug: "priotp",
    title: "PRIoTP — Context-Aware Partial-Reliable IoT Transport",
    category: "research",
    year: 2026,
    featured: true,
    paper: "https://ieeexplore.ieee.org/document/11659426",
    repoNote: "Private research repository",
    tech: ["IoT", "Network Protocols", "Edge Intelligence", "Reinforcement Learning"],
    summary:
      "A context-aware partial-reliable IoT transport protocol driven by edge intelligence, designed to decide which messages deserve guaranteed delivery versus bounded loss.",
    problem:
      "IoT devices waste energy and bandwidth retransmitting telemetry that has already lost its temporal value — full reliability is too expensive, while zero reliability drops critical events.",
    approach:
      "Designed PRIoTP to incorporate context (data type, freshness, and edge-side intelligence) so traffic is classified into dynamic reliability tiers and only high-value messages trigger retransmission guarantees.",
    outcome:
      "Published at the 2026 22nd IEEE International Conference on Distributed Computing in Smart Systems and the Internet of Things (DCOSS-IoT), DOI 10.1109/DCOSS-IoT69657.2026.00109.",
    highlights: [
      "Published in IEEE Xplore (DCOSS-IoT 2026)",
      "Context-aware reliability tiers instead of all-or-nothing delivery",
      "Edge intelligence drives per-message retransmission decisions",
    ],
  },
  {
    slug: "lapwise-ai",
    title: "LapWise AI — RAG Expert Laptop Recommender",
    category: "software",
    year: 2025,
    featured: true,
    github: "https://github.com/ashikonik/laptop_recommender",
    tech: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "FastAPI",
      "PySpark",
      "Apache Spark",
      "FAISS HNSW",
      "Qdrant",
      "BAAI/bge-base-en-v1.5",
      "MinHash LSH",
    ],
    summary:
      "An end-to-end RAG expert recommendation system indexing 8,485 unique laptops across 127k passages, with hybrid metadata-vector retrieval, SSE chat streaming, and a React 19 dashboard.",
    problem:
      "Generic laptop shopping experiences don't understand natural-language constraints ('light, under $800, good battery for college') and treat specs as a flat list. Building a real RAG pipeline requires end-to-end Big Data work — ingestion, dedup, embedding, indexing, retrieval, re-ranking, and grounded answer generation.",
    approach:
      "Architected an end-to-end RAG expert recommendation system indexing 8,485 unique laptops across 127k passages using BAAI/bge-base-en-v1.5 embeddings and FAISS HNSW / Qdrant. Engineered a distributed data pipeline in Apache Spark executing MinHash LSH deduplication and KNN missing-value imputation across multi-source scraped catalogues. Built an asynchronous FastAPI backend with hybrid metadata-vector filtering and SSE chat streaming, paired with a modern React 19, Vite, and Tailwind CSS dashboard.",
    outcome:
      "End-to-end production-shaped system with a Spark-side data pipeline, FAISS / Qdrant indexing, hybrid retrieval, and a streaming chat UI. Built as the CSE488 Big Data Analytics term project.",
    highlights: [
      "127k passages across 8,485 unique laptops, indexed with BAAI/bge-base-en-v1.5 + FAISS HNSW / Qdrant",
      "Spark pipeline: MinHash LSH dedup + KNN imputation on multi-source catalogues",
      "Hybrid metadata-vector retrieval with SSE chat responses",
      "React 19 + Vite + Tailwind dashboard on top of an async FastAPI backend",
    ],
  },
  {
    slug: "medicare",
    title: "MediCare — Personal Medical Record & Emergency Access",
    category: "software",
    year: 2025,
    featured: true,
    github: "https://github.com/ashikonik/MediCare",
    live: "https://medi-care-orpin-phi.vercel.app",
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "MUI",
      "NextAuth v5",
      "Prisma 7",
      "PostgreSQL",
      "Google Cloud Vision",
      "Zod",
      "Vercel",
    ],
    summary:
      "A patient-owned medical-record and emergency-access platform — patients register, photograph prescriptions for OCR pre-fill, track medications on a calendar, and share time-limited access with verified doctors. A separate, QR-coded, no-login page gives first responders the critical bits.",
    problem:
      "Patients don't own their own medical records — they live in scattered paper prescriptions, clinic folders, and whatever a doctor's office remembers. Emergency responders have no reliable way to read blood type, allergies, conditions, meds, or next-of-kin when a patient can't speak.",
    approach:
      "Next.js 16 app with NextAuth (JWT sessions, role-based access) on top of Prisma 7 and Postgres. Patients fill in a medical profile, photograph prescriptions or lab reports and have them read via Google Cloud Vision OCR with a heuristic medication-form pre-fill, and track medications on a monthly calendar. Doctors must be verified before acting on patient data. Patients control who sees what via revokable sharing. A separate unauthenticated, QR-coded emergency page exposes only the minimum a first responder needs.",
    outcome:
      "Shipped as a live full-stack Vercel deployment. The project went through three stages during CSE412: an SRS as MediVault, a design doc as CareNexus, and the published implementation as MediCare.",
    highlights: [
      "Role-based patients, doctors, and admin with a doctor-verification gate",
      "Prescription OCR via Google Cloud Vision + heuristic medication-form pre-fill",
      "Token-based, no-login emergency profile page with QR code and simulated SOS",
      "Patient-controlled shareable access to records with revocation",
    ],
  },
  {
    slug: "cherryso",
    title: "CherrySo — Full-Stack E-Commerce for Bangladesh",
    category: "software",
    year: 2026,
    github: "https://github.com/ashikonik/cherryso",
    tech: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Drizzle ORM",
      "PostgreSQL",
      "Supabase",
      "Zustand",
      "Zod",
      "Upstash Redis",
      "Netlify",
    ],
    summary:
      "A high-performance full-stack e-commerce platform built for modern online retail in Bangladesh — SSR catalog, Bangladeshi payment flows, RBAC backoffice, and Steadfast courier integration.",
    problem:
      "Most off-the-shelf e-commerce stacks don't fit Bangladeshi reality: they don't know what bKash or Nagad looks like, they don't understand Inside-Dhaka vs Sub-Dhaka vs Outside-Dhaka shipping, and they force admin workflow through generic CMS forms.",
    approach:
      "Built with Next.js 15 (App Router), Drizzle ORM, Supabase (auth + storage), and Tailwind CSS v4. Customer side: SSR catalog, tag search, persistent cart via Zustand, guest checkout, bKash/Nagad payment flows with TrxID verification and COD fallback, and intelligent shipping-fee calculation. Admin side: RBAC, multi-image uploads to Supabase Storage, 1-click order-status updates, Steadfast courier booking + webhooks, and dynamic MFS configuration without redeploying. Hardened with Upstash Redis rate limits on auth/checkout/submit, Zod validation on every action, and Netlify scheduled functions for background reconciliation.",
    outcome:
      "Built end-to-end for Netlify deployment with Drizzle transactions, zero-trust server pricing, atomic stock reservation, and regional courier/MFS workflows.",
    highlights: [
      "Bangladeshi-payments-first: bKash/Nagad with TrxID verification + COD",
      "Zone-aware shipping across Inside Dhaka / Sub-Dhaka / Outside Dhaka",
      "RBAC admin with multi-image Supabase uploads and Steadfast courier booking",
      "Abuse protection via Upstash Redis rate limits on auth/checkout/submit",
    ],
  },
  {
    slug: "storm-free",
    title: "Free-Tier STORM — Multi-Provider Knowledge Curation",
    category: "software",
    year: 2026,
    github: "https://github.com/ashikonik/storm-free",
    tech: [
      "Python",
      "LLM Pipelines",
      "Multi-Provider Failover",
      "DuckDuckGo",
      "Streamlit",
      "TOML",
      "GitHub Actions",
    ],
    summary:
      "Runs Stanford's STORM LLM knowledge-curation pipeline using only free-tier hosted APIs, with automatic rate-limit failover across 22 providers and zero paid embedding keys.",
    problem:
      "Running multi-stage LLM research pipelines like STORM typically requires paid OpenAI keys for both generation and embeddings, and single free-tier providers fail mid-run on rate limits or silent model retirements.",
    approach:
      "Built a multi-provider orchestration wrapper around Stanford STORM supporting 22 free-tier hosted LLM APIs (Groq, Gemini, Mistral, NVIDIA NIM, Cohere, DeepSeek, and more), keyless DuckDuckGo retrieval without paid embeddings, and stage-specific model routing across research, outline, generation, and polishing. Added a nightly GitHub Actions probe tracking retired models and working fallbacks.",
    outcome:
      "Enables anyone with free API keys to generate cited Wikipedia-style research articles from a local CLI or optional Streamlit UI without credit-card lock-in.",
    highlights: [
      "Automatic failover across 22 free-tier LLM providers on rate limits",
      "Stage-level model diversity across research, outlining, and writing",
      "Keyless DuckDuckGo search with zero OpenAI embedding dependency",
      "Automated nightly CI health probes detecting retired free-tier models",
    ],
  },
  {
    slug: "skills-library-mcp",
    title: "Skills & Agents Library MCP",
    category: "software",
    year: 2026,
    github: "https://github.com/ashikonik/skills-library-mcp",
    tech: ["JavaScript", "MCP", "Node.js", "Stdio", "Agent Tooling"],
    summary:
      "A curated library of 1,027 agent skills and 115 standalone agent personas across 38 domains, paired with an offline stdio MCP server for on-demand discovery and installation.",
    problem:
      "AI coding assistants repeatedly reinvent instructions across sessions because reusable skills and specialized subagent personas live fragmented across repos without attribution or offline search.",
    approach:
      "Compiled 1,027 skills and 115 standalone agent definitions (plus 14 pipeline-internal agents) into a machine-indexed corpus with full upstream license tracking (CREDITS.md) and a 38-domain routing guide. Built an offline stdio MCP server so harnesses like Claude Code, Codex, OpenCode, Cline, and puku-cli can query and pull matching entries directly into context.",
    outcome:
      "Published open source on GitHub and listed as a Verified Publisher / Code Verified server on the M8ven Trust Index.",
    highlights: [
      "1,027 skills and 115 standalone agent personas indexed offline",
      "38-domain routing guide and per-entry upstream license attribution",
      "Offline stdio MCP server compatible with Claude Code, Codex, OpenCode, and Cline",
      "Verified Publisher & Code Verified listing on M8ven Trust Index",
    ],
  },
  {
    slug: "toolshed-mcp",
    title: "Toolshed MCP — Unified Skill Registry & Proxy",
    category: "software",
    year: 2026,
    github: "https://github.com/ashikonik/toolshed-mcp",
    tech: ["TypeScript", "MCP", "BM25", "GitHub API", "Node.js"],
    summary:
      "A standalone TypeScript MCP server indexing every local skill, agent, and command with ranked BM25 search, content-hash deduplication, runtime GitHub source registration, and external MCP proxying.",
    problem:
      "Developers using multiple AI coding harnesses end up with overlapping skill directories across `~/.claude`, `~/.codex`, and `~/.config/opencode`, plus dozens of separate MCP servers cluttering tool budgets.",
    approach:
      "Built a zero-external-service TypeScript MCP server providing 10 tools (`search_registry`, `get_entry`, `add_github_source`, `proxy_call`, and more) with ranked BM25 lookup, content-hash deduplication that preserves corpus aliases, dry-run defaults on every write, and an idempotent multi-harness installer.",
    outcome:
      "Gives any coding agent unified offline discovery across machine corpora alongside on-demand GitHub fetching and MCP server proxying.",
    highlights: [
      "Ranked BM25 search across local skills, agents, and slash commands",
      "Content-hash deduplication preserving provenance aliases across corpora",
      "Runtime GitHub repository indexing and skill installation",
      "Built-in proxy_discover / proxy_call bridge to external MCP servers",
    ],
  },
  {
    slug: "orchestrator-mcp",
    title: "Orchestrator MCP — Policy-Gated Git & Task Board",
    category: "software",
    year: 2026,
    github: "https://github.com/ashikonik/orchestrator-mcp",
    tech: ["TypeScript", "MCP", "Git Automation", "Policy Engine"],
    summary:
      "A TypeScript MCP server giving coding agents a JSON task board and git repository workflow with 22 tools, a 54-rule declarative policy gate, and shell-free argv git execution.",
    problem:
      "Giving autonomous coding agents raw Bash access for git and task management forces users either to click endless confirmation prompts or to expose irreversible git operations with no guardrails.",
    approach:
      "Implemented 22 MCP tools across task board management, git worktrees/commits/PRs, and policy inspection. Replaced prompt confirmation with a 54-rule declarative policy table (`allow`, `deny`, and satisfiable `conditional` verdicts that tell the agent what evidence is missing) and locked every git command to a literal argv table executed with `shell: false`.",
    outcome:
      "Demonstrates auditable, deterministic agent orchestration where every conditional policy rule is unit-tested for satisfiability and arbitrary shell injection is structurally impossible.",
    highlights: [
      "22 tools uniting a repo-local JSON task board and git worktree/commit workflow",
      "54-rule declarative policy table returning allow, deny, or conditional verdicts",
      "58 literal git argv definitions executed with shell: false — zero shell pass-through",
      "Every write tool supports dry_run preview before mutating state",
    ],
  },
  {
    slug: "verifier-mcp",
    title: "Verifier MCP — Manifest-Resolved Check Runner",
    category: "software",
    year: 2026,
    github: "https://github.com/ashikonik/verifier-mcp",
    tech: ["TypeScript", "MCP", "SHA-256 Evidence", "Verification"],
    summary:
      "An MCP server that runs manifest-resolved project checks (test, lint, typecheck, build) across Node, Python, Rust, and Go without shell access and writes SHA-256-digested run records.",
    problem:
      "Coding agents frequently claim tests passed using unverified self-reports or arbitrary Bash invocations that policy layers cannot audit or reproduce later.",
    approach:
      "Built a 4-tool MCP server (`verify_run`, `verify_record`, `verify_list`, `policy_get`) gated by 6 policy rules (`VR-1` to `VR-6`). Callers specify only a check category (`test`, `lint`, `typecheck`, `build`), which resolves strictly against `package.json`, `pyproject.toml`/`tox.ini`, `Cargo.toml`, or `go.mod` with no arbitrary custom command strings, recording exit codes, git state, and SHA-256 digests under `.verifier/runs/`.",
    outcome:
      "Turns agent verification claims into durable, tamper-evident JSON run records tied to the exact commit and modified files.",
    highlights: [
      "Manifest-only check resolution across Node, Python, Rust, and Go",
      "Deliberately blocks free-form custom shell commands",
      "Durable `.verifier/runs/<id>.json` records sealed with SHA-256 digests",
    ],
  },
  {
    slug: "content-creation-mcp",
    title: "Content Creation MCP — Multi-Dialect Skills Server",
    category: "software",
    year: 2026,
    github: "https://github.com/ashikonik/content-creation-mcp",
    tech: ["Python", "MCP", "Streamable HTTP", "Stdio", "Multi-Agent"],
    summary:
      "A harness-agnostic MCP server exposing 64 content-creation skills and 15 agents across video, image, audio, text, and 3D domains, rendered dynamically into 5 agent dialects.",
    problem:
      "Creative skills and agent prompts are usually tied to a single vendor's directory layout and frontmatter format, breaking portability across Claude Code, Codex, Cursor, and OpenCode.",
    approach:
      "Structured 64 multimodal skills and 15 agents across 8 content domains and exposed them over both bearer-authenticated Streamable HTTP and local stdio MCP transports. Built a dialect renderer (`render_skill`) that transforms each portable skill on the fly into Claude frontmatter, OpenAI YAML, AGENTS.md sections, Cursor rules, or plain markdown with zero filesystem writes.",
    outcome:
      "Delivers portable creative-production workflows to any MCP-capable client from a single Python server.",
    highlights: [
      "64 skills and 15 agents spanning video, image, audio, text, and 3D",
      "Supports both authenticated Streamable HTTP and local stdio transports",
      "Renders skills dynamically into 5 harness-native dialects",
    ],
  },
  {
    slug: "mcp-collection",
    title: "MCP Collection — Cross-Harness Setup & Health CLI",
    category: "software",
    year: 2026,
    github: "https://github.com/ashikonik/mcp-collection",
    tech: ["Shell", "Node.js", "MCP", "Cross-Harness CLI"],
    summary:
      "A unified configuration suite and health-check CLI wiring 15 local and standalone MCP servers seamlessly across OpenCode, Cline, Claude Code/Desktop, Cursor, Windsurf, and Google Antigravity.",
    problem:
      "Every AI IDE and CLI stores MCP server definitions in a different JSON/TOML schema and path, making multi-harness setup error-prone when switching tools or machines.",
    approach:
      "Curated 15 MCP servers (5 local workspace servers plus 10 zero-config NPM/UVX servers covering Playwright, Chrome DevTools, memory graphs, and sequential thinking) and built automated OS/runtime health checks alongside per-harness registration scripts.",
    outcome:
      "Reduces provisioning a complete 15-server MCP environment across six major agent harnesses to a single CLI run.",
    highlights: [
      "Supports OpenCode, Cline/Roo Code, Claude Code/Desktop, Cursor, Windsurf, and Antigravity",
      "Automated OS and runtime health check (`node`, `npm`, `npx`, `python3`, `uvx`, `git`)",
      "Integrates 5 custom workspace MCP servers alongside 10 standalone servers",
    ],
  },
  {
    slug: "iov-simulation-dhaka",
    title: "IoV Simulation of Dhaka City in the ONE Simulator",
    category: "research",
    year: 2025,
    paper: "https://ieeexplore.ieee.org/abstract/document/11491083",
    tech: ["ONE Simulator", "Java", "OpenStreetMap", "DTN Routing"],
    summary:
      "Integrated and validated real Dhaka map data inside the ONE Simulator to study Internet-of-Vehicles performance in a dense, real-world city, and extended that work to measure how pedestrian movement changes IoV delivery.",
    problem:
      "Most IoV simulation studies use idealized or Western-city maps. Dhaka's road network — dense, irregular, mixed-traffic — behaves very differently, so results from generic maps don't transfer.",
    approach:
      "Imported and validated OpenStreetMap data for Dhaka into the ONE Simulator, fixed geometry and connectivity issues in the converted map, and ran DTN routing experiments over realistic vehicle movement. A follow-up study measured how pedestrian movement patterns change IoV delivery performance.",
    outcome:
      "Two peer-reviewed papers published at IEEE ICCIT 2025: one on map-data integration and validation, one on the impact of pedestrian movement on IoV performance and simulation. The validated Dhaka map is now part of the DHMAINetRG research group's ongoing simulation pipeline.",
    highlights: [
      "Two IEEE ICCIT 2025 publications produced from this work",
      "Validated real Dhaka OSM data for reproducible IoV experiments",
      "Shared research asset inside the DHMAINetRG group",
    ],
  },
  {
    slug: "monochrome-music-apps",
    title: "Monochrome Music — Cross-Platform Native Shells",
    category: "software",
    year: 2025,
    github: "https://github.com/ashikonik/monochrome-music-apps",
    tech: [
      "Electron",
      "Capacitor",
      "JavaScript",
      "NSIS",
      "electron-builder",
      "Shell",
    ],
    summary:
      "Native desktop and mobile shells wrapping the open-source Monochrome music player — Windows (NSIS .exe), Linux (.deb / .pacman / .AppImage / Flatpak), Android (APK / AAB), and iOS (IPA via Xcode).",
    problem:
      "Monochrome is a great web-based music client, but most users want a real installed app on their phone and laptop, not a browser tab — and packaging the same web payload across four platforms from one codebase is fiddly.",
    approach:
      "Built one bundled Monochrome web build and packaged it in thin Electron (desktop) and Capacitor (Android/iOS) shells. Electron-builder produces installers for each Linux format plus a Windows NSIS installer; Capacitor wraps the same bundle for Android and iOS, with the iOS build assembled via Xcode on macOS. Upstream Monochrome is consumed via public API instances with automatic failover — no music stored in-repo.",
    outcome:
      "Shipped finished installable binaries in deliverables/ for all four platforms. Repo documents the full build/packaging process, fallbacks when a toolchain component was unavailable, and the release roadmap.",
    highlights: [
      "Four platforms from one bundled web payload",
      "Real packaged installers (.exe, .deb, .pacman, .AppImage, Flatpak, APK, AAB, IPA)",
      "Reuses the upstream Monochrome API with automatic instance failover",
    ],
  },
  {
    slug: "metro-rail-ticketing",
    title: "Metro Rail Ticketing System",
    category: "software",
    year: 2024,
    github: "https://github.com/ashikonik/Metro-Rail-Ticketing-System",
    tech: ["C", "CLI Design"],
    summary:
      "A fully functional CLI-based metro ticketing system with an intuitive, minimal-keyboard navigation interface, reducing user interaction steps while enforcing access control.",
    problem:
      "Ticketing flows are usually click-heavy. The challenge: make a terminal interface fast enough that buying a ticket takes fewer keystrokes than a GUI takes clicks — while still enforcing access control.",
    approach:
      "Designed a fully functional CLI-based ticketing system in C with an intuitive, minimal-keyboard navigation interface. Implemented role-based secure login (user and admin), enforcing access control at the application level.",
    outcome:
      "A complete ticketing system where routine purchases are a few keystrokes, and admin operations (fares, routes, reports) are walled off behind application-level access control.",
    highlights: [
      "Minimal-keyboard navigation reduces interaction steps",
      "Role-based secure login (user / admin) enforced in-app",
      "Written in portable, dependency-free C",
    ],
  },
  {
    slug: "library-management-system",
    title: "Library Management System",
    category: "software",
    year: 2024,
    repoNote: "Private repository",
    tech: ["Java", "JavaFX", "OOP", "File Persistence"],
    summary:
      "A GUI-based JavaFX desktop application with role-differentiated login for librarians and students, and a file-based data persistence system that requires no database.",
    problem:
      "Small libraries need real software — circulation, members, catalogs — but can't run or maintain a database server.",
    approach:
      "Built a GUI-based desktop application with role-differentiated login, enabling distinct workflows for librarians and students. Engineered a file-based data persistence system, ensuring secure and reliable storage of all records without a database dependency.",
    outcome:
      "A complete desktop system: librarians manage the catalog and loans, students browse and borrow, and all data survives restarts through the custom persistence layer.",
    highlights: [
      "Two distinct role workflows from a single codebase",
      "Custom file-based persistence — zero database dependency",
      "Full GUI desktop experience in JavaFX",
    ],
  },
];

const publications = [
  {
    title:
      "Protocol-Aware Geometric Inconsistency Analysis Framework for IoT Network Manifold Anomalies",
    venue: "ACM",
    conference:
      "Proceedings of the 13th International Conference on Next Generation Computing, Communication, Systems and Security (NSysS '26)",
    shortConference:
      "13th International Conference on Next Generation Computing, Communication, Systems and Security (NSysS) 2026",
    doi: "10.1145/3872188.3872206",
    link: "https://dl.acm.org/doi/10.1145/3872188.3872206",
    pages: "64-71",
    date: "2026",
    publishedOrder: 202612,
    authors: [
      "S. M. Nafis Shahriar",
      "Pulok Akibuzzaman",
      "Md Ashik Uz Zaman",
      "Nusrat Rahman Aurna",
      "Sadia Fahmida Islam",
      "Michael Georgiades",
      "Hasan MA Islam",
    ],
  },
  {
    title:
      "PRIoTP: Towards Context-Aware Partial Reliable Application-Layer IoT Protocol with Edge Intelligence",
    venue: "IEEE",
    conference:
      "2026 22nd International Conference on Distributed Computing in Smart Systems and the Internet of Things (DCOSS-IoT)",
    shortConference:
      "22nd International Conference on Distributed Computing in Smart Systems and the Internet of Things (DCOSS-IoT) 2026",
    doi: "10.1109/DCOSS-IoT69657.2026.00109",
    link: "https://ieeexplore.ieee.org/document/11659426",
    date: "2026",
    publishedOrder: 202606,
  },
  {
    title:
      "Design and Implementation of a Generative Pre-Trained Transformer for Universities of Bangladesh",
    venue: "IEEE",
    conference:
      "2026 IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence & Networking (QPAIN)",
    shortConference:
      "IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence & Networking (QPAIN) 2026",
    doi: "10.1109/QPAIN69676.2026.11545594",
    link: "https://ieeexplore.ieee.org/document/11545594/",
    date: "2026",
    publishedOrder: 202604,
  },
  {
    title:
      "Integration and Validation of Map Data in the ONE Simulator: IoV in Dhaka City Perspective",
    venue: "IEEE",
    conference:
      "2025 28th International Conference on Computer and Information Technology (ICCIT)",
    shortConference:
      "28th International Conference on Computer and Information Technology (ICCIT) 2025",
    doi: "10.1109/ICCIT68739.2025.11491083",
    link: "https://ieeexplore.ieee.org/abstract/document/11491083",
    date: "2025",
    publishedOrder: 202512.2,
  },
  {
    title:
      "The Impact of Pedestrian Movement on IoV Performance and Simulation",
    venue: "IEEE",
    conference:
      "2025 28th International Conference on Computer and Information Technology (ICCIT)",
    shortConference:
      "28th International Conference on Computer and Information Technology (ICCIT) 2025",
    doi: "10.1109/ICCIT68739.2025.11491296",
    link: "https://ieeexplore.ieee.org/abstract/document/11491296",
    date: "2025",
    publishedOrder: 202512.1,
  },
];

const education = [
  {
    institution: "East West University",
    credential: "B.Sc. in Computer Science and Engineering",
    score: "CGPA 3.60 / 4.00 (117 credits completed)",
    period: "Fall 2023 – May 2027 (Expected)",
  },
  {
    institution: "Dhaka Imperial College",
    credential: "Higher Secondary Certificate (Science)",
    score: "GPA 5.00 / 5.00",
    period: "2021 – 2022",
  },
  {
    institution: "Ideal School and College",
    credential: "Secondary School Certificate (Science)",
    score: "GPA 4.83 / 5.00",
    period: "2019 – 2020",
  },
];

const experience = [
  {
    role: "Research Assistant",
    org: "DHMAINetRG – East West University",
    period: "Jun 2025 – Present",
    location: "Dhaka, Bangladesh",
    bullets: [
      "Learned to conduct guided academic research on computer networks and network protocols under Dr. Hasan Mahmood Aminul Islam, Dept. of CSE.",
      "Developed academic writing skills by independently authoring literature reviews and contributing to manuscripts.",
      "Gained hands-on experience analyzing network simulation results using the ONE Simulator.",
    ],
  },
  {
    role: "Website Developer & QA Analyst",
    org: "East West University",
    period: "Oct 2025 – Jan 2026",
    location: "Dhaka, Bangladesh",
    bullets: [
      "Learned CMS-based information architecture by restructuring and migrating pages for a newly launched university website.",
      "Built practical quality-assurance skills by systematically identifying and resolving inconsistencies before public release.",
    ],
  },
  {
    role: "E-Commerce Seller",
    org: "Etsy",
    period: "May 2024 – Jun 2024",
    location: "Remote",
    hidden: true,
    bullets: [
      "Managed and maintained multiple seller accounts, consistently updating product listings to improve visibility.",
      "Enhanced product presentation by editing images with Adobe Photoshop, directly supporting sales readiness.",
    ],
  },
];

const skills = {
  Languages: [
    "C",
    "C++",
    "Java",
    "Python",
    "JavaScript",
    "TypeScript",
    "SQL",
  ],
  "Web & Backend": [
    "React",
    "Next.js",
    "Node.js",
    "FastAPI",
    "Express.js",
    "Tailwind CSS",
    "Vite",
  ],
  "Data & Vector": [
    "PostgreSQL",
    "MySQL",
    "Apache Spark",
    "PySpark",
    "Qdrant",
    "FAISS",
    "Prisma",
  ],
  "Tools & OS": [
    "Git",
    "GitHub Actions",
    "Docker",
    "LaTeX",
    "Linux (Arch, Debian)",
    "ONE Simulator",
    "MCP",
  ],
};

const certifications = [
  {
    title: "CYBRIXEN Certified Cyber Ready (CCCR)",
    issuer: "Cybrixen",
    issued: "19 October 2026",
    credentialId: "CCCR-2026-8176",
    link: "https://www.credly.com/users/md-ashik-uz-zaman",
  },
  {
    title: "RED FLAG CTF 2026 – Certificate of Participation",
    issuer: "Peshawar Pentesters Community",
    issued: "17 October 2026",
    detail: "Online Capture The Flag competition",
  },
];

const interests = [
  "Computer Networks",
  "Network Protocols",
  "Retrieval-Augmented Generation (RAG)",
  "Cybersecurity",
  "Academic Research",
];

const activities = [
  {
    role: "Senior Member",
    org: "East West University Robotics Club",
    period: "Spring 2024 – Present",
    bullets: [
      "Led orientation sessions for new member cohorts, streamlining the onboarding process for incoming students.",
      "Volunteered at multiple workshops and seminars, actively supporting the club's technical and community events.",
    ],
  },
  {
    role: "Founding Member",
    org: "East West University Cyber Security Club",
    period: "Fall 2024 – Present",
    bullets: [
      "Helped establish the club from the ground up, contributing to its founding structure and initial membership drive.",
      "Organized and participated in multiple orientation programs and workshops, growing the club's active member base.",
    ],
  },
];

export {
  profile,
  projects,
  publications,
  education,
  experience,
  skills,
  certifications,
  activities,
  interests,
};
