// Every fact on the page lives here, so a resume update is a one-file change.

export const profile = {
  first: "Karan",
  name: "Karan Gupta",
  role: "Full Stack Developer & App Lead",
  org: "XCEED, NIT Jalandhar",
  also: { role: "Website Developer Intern", org: "CollabAdda" },
  place: "Jalandhar, India",
  timeZone: "Asia/Kolkata",
  email: "guptakaran0720@gmail.com",
  resume: "/resume.pdf",
  links: [
    { label: "GitHub", href: "https://github.com/guptakaran20" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/guptakaran0720/" },
    { label: "LeetCode", href: "https://leetcode.com/u/guptakaran0720/" },
  ],
};

// Words on the flip calendar in the hero: "I build ___"
// kept short so the calendar page stays as big as the headline
export const flipWords = ["AI Systems", "Backends", "Mobile Apps", "Real-Time Apps", "Full Stack"];

export type Project = {
  title: string;
  kicker: string;
  body: string;
  points?: string[];
  impact?: { metric: string; label: string }[];
  tech: string[];
  live?: string;
  liveLabel?: string; // link text when `live` isn't a live site, e.g. a demo video
  code?: string;
  shot?: string; // a full-page screenshot of the live site, scrolled on a monitor
  phone?: string; // a phone-width screenshot, shown on a phone instead
  inside?: { shot?: string; phone?: string }; // screens for the second, "Inside" card: a monitor, a phone, or both
};

export type Room = {
  id: string;
  plaque: [string, string];
  title: string;
  tagline: string;
  intro: string; // the opening line inside the room
  checklist: string[];
  door: string; // door paint
  glow: string; // light spilling out when it opens
  projects: Project[];
};

export const rooms: Room[] = [
  {
    id: "ai",
    plaque: ["AI", "SYSTEMS"],
    title: "AI Systems",
    tagline: "Face recognition on 30+ live cameras",
    intro: "The face-recognition attendance platform behind 30+ live cameras at NIT Jalandhar, the AI tools that turn lectures into notes and quizzes, and a model that tells LLM gateways how many tokens to reserve.",
    checklist: [
      "RetinaFace → AdaFace → FAISS, live on RTSP",
      "Anti-spoofing on ONNX Runtime",
      "Active learning & nightly index rebuilds",
      "LLM notes & quizzes, learned token budgets",
      "GPU telemetry, health checks, rollbacks",
    ],
    door: "#24324f",
    glow: "#ffcf8a",
    projects: [
      {
        title: "ILEED",
        shot: "/projects/ileed.jpg",
        inside: { shot: "/projects/xceed-home.jpg", phone: "/projects/xceed-app.jpg" },
        kicker: "XCEED · 316 PRs · 302 merged · 670+ commits · Jun 2026 – now",
        body: "Intelligent Learning Engagement and Entity Detection (formerly iAMS): the AI attendance platform for 1,000+ students at NIT Jalandhar.",
        points: [
          "Integrated a FAISS vector index with the Node.js backend for live RTSP identification, running RetinaFace detection, AdaFace IR-50 embeddings and MiniFASNetV2 anti-spoofing on ONNX Runtime; fixed an OpenMP index deadlock, a FAISS IVF rebuild crash past 1,000 vectors, and an RTSP reader use-after-free that crashed the ML service at every camera switch.",
          "Rolled out a CAFace model next to AdaFace (ONNX export, automatic re-embedding), moved RetinaFace onto the GPU, added a YOLO face detector switch and bit-identical fused GPU kernels for zoom passes, with a nightly Option Sweep that replays real classes to compare every model and detector against the baseline.",
          "Per-frame voting after DBSCAN clustering, recovering 29 students across 9 periods who were marked absent when neighbouring faces merged.",
          "Active learning that keeps only clear face crops (sharpness, head pose, detector score, runner-up margin), with automated ERP embeddings and nightly FAISS rebuilds.",
          "Split the Node.js server into an IPC-routed pool of quiz and learning workers that replaces frozen processes on its own.",
          "AI Studio: notes and quizzes from lecture transcripts and PDF/PPTX slides (up to 600 pages) with Claude and Gemini, reserving each call's worst-case cost so credit limits hold.",
          "Tracked down production bottlenecks behind 11.9s responses and an 11.3% timeout rate, and fixed an unbounded stream memory leak (heap at 91%).",
          "Hardened sign-in with 15-minute access tokens and rotating refresh tokens, Google password reset, and captcha, institute-only and send caps against help-desk code abuse.",
          "A Dev Workspace for contributors (assigned files, hosted previews, PRs, an after-deploy board), and OTA publishing moved from GitHub Actions onto the server.",
          "One-click deploys with health checks and automatic rollback, a GPU dashboard with MIG/VRAM telemetry, uptime alerting, a MongoDB console, and fixes for broken access control and data-leak vulnerabilities.",
        ],
        impact: [
          { metric: "2.0s → 915ms", label: "ERP list load" },
          { metric: "29", label: "students recovered from cluster merges" },
          { metric: "0 of 60", label: "requests dropped when a worker is killed" },
        ],
        tech: ["Node.js", "Express", "React", "Python", "MongoDB", "FAISS", "ONNX Runtime", "FFmpeg", "Claude API", "Gemini API"],
        live: "https://xceed.nitj.ac.in/ams-manual",
      },
      {
        title: "llm-reserve",
        shot: "/projects/llm-reserve.png",
        kicker: "Learned token budgets for LLM gateways",
        body: "LLM gateways reserve max_tokens for every request and turn away work they could serve. llm-reserve predicts a tight 95th-percentile bound on each request's output length from its prompt, so the gateway reserves what a request will likely cost instead.",
        points: [
          "Averages an XGBoost and a PyTorch MLP quantile regressor (pinball loss) over 29 hand-built prompt features and a MiniLM embedding, evaluated on 140k completions from 13 open models.",
          "Served by FastAPI on ONNX Runtime, with atomic Redis Lua reservations and refunds across workers in docker compose.",
          "Leak-checked splits, matched-coverage comparisons and a test split scored once; 48 findings logged, including where it falls short.",
        ],
        impact: [
          { metric: "−20.4%", label: "tokens reserved at equal 95% coverage" },
          { metric: "1.48×", label: "requests admitted vs max_tokens" },
          { metric: "0.45 ms", label: "/reserve p99" },
        ],
        tech: ["Python", "PyTorch", "XGBoost", "ONNX Runtime", "FastAPI", "Redis", "Docker"],
        code: "https://github.com/guptakaran20/LLM-Reserve",
      },
    ],
  },
  {
    id: "mobile",
    plaque: ["MOBILE", "APPS"],
    title: "Mobile Apps",
    tagline: "One codebase, Android and iOS",
    intro: "The Android & iOS app for XCEED's attendance platform, built on Capacitor from the first commit and live on Google Play and the App Store.",
    checklist: [
      "Built on Capacitor from the first commit",
      "Delta over-the-air updates",
      "PIN, biometrics, deep links",
      "SOS alerts with live location",
      "Home-screen widget for every role",
    ],
    door: "#3d2c3a",
    glow: "#ffb4a2",
    projects: [
      {
        title: "XCEED Learning App",
        phone: "/projects/xceed-login.jpg",
        inside: { phone: "/projects/xceed-help-m.jpg" },
        kicker: "App Lead · 28 PRs · 26 merged · Aug 2026 – now",
        body: "The Android & iOS app for the AMS platform, live on Google Play and the App Store, which I lead.",
        points: [
          "Built the app from the first commit on Capacitor: PIN and biometric sign-in, deep links, and multi-account switching.",
          "Delta over-the-air updates published through GitHub Actions, shipping only the files a release changed.",
          "Automated web → app code sync with custom merge drivers, keeping mobile-only code behind override seams.",
          "An SOS alert that notifies every admin and shares the sender's live location every 30s, even with the app closed.",
          "Push notifications with Firebase Cloud Messaging, offline-first caching, and an iOS build with Universal Links, launched on the App Store.",
          "An Android home-screen widget with student, faculty and admin views: today's classes by the clock, absent roll numbers and attendance trails, opening straight to the class or assignment it shows.",
          "A quiz screen lock, account switching, a dismissable update banner, and OTA guards that refuse a release pointing phones at a local server and clean up abandoned bundles.",
        ],
        impact: [
          { metric: "21.6 → 0.41 MB", label: "per small OTA release" },
          { metric: "100+", label: "automated web → app syncs" },
          { metric: "2 stores", label: "from one codebase" },
        ],
        tech: ["Capacitor", "React", "Vite", "Firebase Cloud Messaging", "TanStack Query", "GitHub Actions"],
      },
    ],
  },
  {
    id: "systems",
    plaque: ["DISTRIBUTED", "SYSTEMS"],
    title: "Distributed Systems",
    tagline: "Queues, workers and real-time state",
    intro: "Systems that keep work moving under load and survive failure: peer-to-peer storage that heals itself, queues, workers, retries and real-time state.",
    checklist: [
      "P2P storage: smart placement, self-repair",
      "DAG pipelines over Redis Streams",
      "Retries, dead-letter queue, XCLAIM recovery",
      "gRPC transport & live WebSockets",
      "Redis matchmaking & Socket.IO leaderboards",
    ],
    door: "#5f7461",
    glow: "#d9ffb8",
    projects: [
      {
        title: "Chunky",
        shot: "/projects/chunky.jpg",
        inside: { shot: "/projects/chunky-heal.jpg" },
        kicker: "Team of 4 · peer-to-peer cloud storage · I owned routing & self-repair",
        body: "Peer-to-peer cloud storage across the laptops you already have: every piece kept as 3 copies on 3 laptops, healing itself when one dies, with no central server. In a team of four, I built how data is placed, moved and repaired, plus the user API and the dashboard.",
        points: [
          "Tiered weighted rendezvous placement on distinct hosts, so copies avoid slow laptops, and ETA-ranked retrieval (RTT + size ÷ bandwidth) with hedged reads to the next holder after 2× ETA.",
          "Streaming upload and download, delta-sync uploads that reuse unchanged chunks, and recovery of a user's files on a fresh laptop from the signed index.",
          "Peer-driven repair with a deterministic leader and takeover, so missing copies come back even when the uploader is gone; owner-only delete across every laptop with derived tokens and tombstones.",
          "The user API, the React dashboard, the 4-node Docker cluster, an end-to-end cluster test, and the benchmark that A/B-tests placement and retrieval against random baselines.",
        ],
        impact: [
          { metric: "11.6×", label: "faster downloads than a random holder" },
          { metric: "0% vs 21.7%", label: "copies on a slow node vs random" },
          { metric: "0.85%", label: "of a file re-sent after a 1% edit" },
        ],
        tech: ["Python", "FastAPI", "React", "Docker", "pytest"],
        live: "https://www.linkedin.com/feed/update/urn:li:activity:7523082004570234881/",
        liveLabel: "Watch the 2-minute demo",
        code: "https://github.com/guptakaran0720/Minimol-2026",
      },
      {
        title: "EventFlow",
        shot: "/projects/eventflow.jpg",
        kicker: "Workflow orchestration engine",
        body: "Runs graph-based (DAG) pipelines across Redis Streams workers, with retries, a dead-letter queue, heartbeat-based stuck-job recovery (XPENDING/XCLAIM), gRPC transport, live WebSocket updates, JWT auth and rate limiting. CI runs pytest, ruff and mypy.",
        tech: ["Python", "FastAPI", "Redis Streams", "PostgreSQL", "SQLAlchemy", "gRPC", "WebSockets", "Next.js", "Docker"],
        live: "https://goeventflow.vercel.app/",
        code: "https://github.com/guptakaran20/EventFlow",
      },
      {
        title: "CodeArena",
        shot: "/projects/codearena.jpg",
        kicker: "Real-time 1v1 coding battles",
        body: "Redis matchmaking, tournaments and live leaderboards synced over Socket.IO. Sandboxed multi-language execution with Piston, JWT and Google OAuth, deployed on AWS EC2 behind Nginx with Prometheus metrics.",
        tech: ["TypeScript", "Next.js", "Node.js", "Express", "MongoDB", "Redis", "Socket.IO", "Docker", "Nginx", "AWS EC2"],
        live: "https://codearenabattle.vercel.app/",
        code: "https://github.com/guptakaran20/CodeBattle",
      },
    ],
  },
  {
    id: "web",
    plaque: ["FULL STACK", "PRODUCTS"],
    title: "Full Stack Products",
    tagline: "From schema to storefront, all shipped",
    intro: "Full stack products, from LLM-powered data tools to a storefront and a reading app. Every one of them is live.",
    checklist: [
      "LLM pipelines streamed over SSE",
      "Cookie auth with CSRF & OAuth",
      "Zod-validated APIs, Prisma, Postgres",
      "Admin panels & sales analytics",
      "Every one of them is live",
    ],
    door: "#a9552f",
    glow: "#ffe1a8",
    projects: [
      {
        title: "ImportlyAI",
        shot: "/projects/importlyai.jpg",
        kicker: "CSV → CRM, mapped by Gemini",
        body: "Maps any CSV onto a standard CRM schema with a multi-stage Gemini pipeline for schema inference, validation and field mapping, streaming live progress over Server-Sent Events. Backed by a benchmark suite of 180+ tests.",
        tech: ["Next.js", "TypeScript", "Node.js", "Express", "Gemini API", "PapaParse"],
        live: "https://importlyai.vercel.app",
        code: "https://github.com/guptakaran20/ImportlyAI",
      },
      {
        title: "SponsorGrid",
        shot: "/projects/sponsorgrid.jpg",
        kicker: "Sponsorship CRM for college clubs",
        body: "Track sponsor leads, deals and funding. HttpOnly-cookie auth with CSRF protection, Google OAuth, Zod-validated APIs, Cloudinary uploads and GitHub Actions CI.",
        tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Zod", "Cloudinary"],
        live: "https://trysponsorgrid.vercel.app/",
        code: "https://github.com/guptakaran20/Sponsorship",
      },
      {
        title: "Arovia Vibes",
        shot: "/projects/arovia.jpg",
        kicker: "eCommerce storefront",
        body: "A storefront with an admin panel, sales analytics and transactional email, finished with fluid micro-animations.",
        tech: ["Next.js", "Supabase", "Resend", "Tailwind CSS", "Framer Motion"],
        live: "https://aroviavibes.vercel.app/",
        code: "https://github.com/guptakaran20/AroviaVibes",
      },
      {
        title: "StrangerBlogs",
        shot: "/projects/strangerblogs.jpg",
        kicker: "Blogging, built for reading",
        body: "Fast rendering, personalised reading modes and a smooth authoring flow.",
        tech: ["React", "JavaScript", "Appwrite", "Tailwind CSS"],
        live: "https://stranger-blogs.vercel.app/",
        code: "https://github.com/guptakaran20/StrangerBlogs",
      },
    ],
  },
];

export type Chapter = {
  year: string;
  range: string;
  title: string;
  where: string;
  points: string[];
  tint: string; // colour of the light behind this chapter
};

export const story: Chapter[] = [
  {
    year: "2026",
    range: "JUN 2026 — NOW",
    title: "Full Stack Developer",
    where: "XCEED, NIT Jalandhar · intern Jun – Jul, full-time from Aug",
    points: [
      "Building the face-recognition attendance platform for 1,000+ students across 30+ cameras.",
      "344 pull requests authored, 328 merged, 860+ commits across the Node.js backend, React client, Python ML service and mobile app.",
    ],
    tint: "#e7a77c",
  },
  {
    year: "2026",
    range: "AUG 2026 — NOW",
    title: "App Lead",
    where: "XCEED Learning App",
    points: [
      "Took the Android & iOS app from its first commit to Google Play and the App Store, and added a home-screen widget for every role.",
      "Cut a small over-the-air release from 21.6 MB to 0.41 MB with delta updates.",
    ],
    tint: "#c99ab4",
  },
  {
    year: "2026",
    range: "NOV 2026 — NOW",
    title: "Website Developer Intern",
    where: "CollabAdda Pvt. Ltd · influencer marketing agency · remote",
    points: [
      "Building the agency's website as a fast, statically exported Next.js site.",
    ],
    tint: "#d9a36a",
  },
  {
    year: "2026",
    range: "GSSOC '26 — NOW",
    title: "Open-source contributor",
    where: "GirlScript Summer of Code · c2siorg/imagelab · stdlib-js",
    points: [
      "Merged a GSSoC PR that hardened auth validation and standardised API responses in a MERN leave-management system.",
      "3 merged fixes to imagelab (EXIF orientation on upload and export, 16-bit to 8-bit decoding) and 3 merged refactors to stdlib.",
      "2,730+ GitHub contributions in the past year, with a 154-day streak, and the LeetCode 200 Days Badge 2026.",
    ],
    tint: "#9fb79a",
  },
  {
    year: "2025",
    range: "2025 — 2029",
    title: "B.Tech, Instrumentation & Control",
    where: "Dr B R Ambedkar NIT Jalandhar · CGPA 8.49",
    points: [
      "Where the code moved from contest problems to production systems.",
      "LeetCode Knight: 1870 rating, top 5.7%, 680+ problems solved including 100+ Hard, and a 253-day streak.",
    ],
    tint: "#9db0d6",
  },
  {
    year: "2025",
    range: "GRADUATED 2025",
    title: "Senior Secondary, Non-Medical",
    where: "Dayanand Model Sr. Sec. School, Jalandhar",
    points: [
      "Physics, chemistry and maths, and the first programs written for fun.",
      "Where it all started.",
    ],
    tint: "#e6c58a",
  },
];

// The split-flap board
export const numbers = [
  { value: "344", label: "Pull requests authored" },
  { value: "328", label: "Merged into main" },
  { value: "860+", label: "Commits shipped" },
  { value: "1000+", label: "Students served" },
  { value: "1870", label: "LeetCode rating" },
  { value: "2730+", label: "Contributions this year" },
];

// The keyboard
export const toolbox: { row: string; keys: string[] }[] = [
  { row: "Languages", keys: ["TypeScript", "JavaScript", "Python", "C/C++", "SQL"] },
  { row: "Frontend", keys: ["React", "Next.js", "Tailwind", "HTML/CSS"] },
  { row: "Backend", keys: ["Node.js", "Express", "FastAPI", "gRPC", "WebSockets", "JWT/OAuth"] },
  { row: "Data", keys: ["PostgreSQL", "MongoDB", "Redis", "MySQL", "SQLAlchemy"] },
  { row: "AI / ML", keys: ["FAISS", "ONNX Runtime", "Face Recognition", "XGBoost", "PyTorch", "Claude API", "Gemini API"] },
  { row: "Ship it", keys: ["Capacitor", "FCM", "Docker", "Nginx", "AWS EC2", "GitHub Actions", "Prometheus", "Jest/Vitest", "pytest"] },
];
