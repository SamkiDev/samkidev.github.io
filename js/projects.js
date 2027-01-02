/*
 * Projects shown on the site, in this order.
 *
 * To add a project, copy one object below and change its values. Nothing else needs editing.
 *
 *   id          short unique name, lowercase with dashes (used in the page address)
 *   title       project name
 *   status      one of: "completed" | "prototype" | "hackathon" | "concept"
 *   statusNote  short honest label shown next to the status
 *   context     where or why it was built
 *   year        year it was built
 *   summary     one or two sentences: what it ACTUALLY does today
 *   highlights  list of things that work today
 *   honesty     what is simulated, fictional or not finished
 *   stack       real technologies, taken from the project's package files
 *   team        optional: who built it
 *   image       optional: { src: "assets/projects/<id>", alt: "...", caption: "..." }
 *               Save two WebP files: <id>.webp (1200x750) and <id>-sm.webp (640x400).
 *   featured    true shows a bigger card in the "All" view
 *   links       { live: "", repo: "" }; leave "" for private repositories or unpublished sites
 *   caseStudy   optional path to a case-study page, e.g. "projects/unipeers.html"
 *   show        false hides the project without deleting it
 */
window.PROJECTS = [
  {
    id: "unipeers",
    title: "UniPeers",
    status: "prototype",
    statusNote: "Live study platform",
    context: "Founder project · peer learning for UNISA students",
    year: 2026,
    summary:
      "A study platform I founded so university students can find peers, join module communities and learn together. Pal, a Gemini-powered study assistant, answers catalogue questions on the device and sends explain, quiz and flashcard requests through a server API.",
    highlights: [
      "Email sign-up limited to an active university domain, with onboarding, profiles and module communities on Supabase",
      "Module threads, replies, study groups, direct messages, shared resources and connection requests stored for signed-in members",
      "Pal answers catalogue lookups on the device; unmatched questions and the module tools go to Gemini, with a shared daily quota",
      "Installable web app with a service worker, plus opt-in web push for messages, SRC notices and event reminders",
      "Privacy notice and terms pages, and account deletion through a server function"
    ],
    honesty:
      "Live prototype. The GitHub repository is private. Student-shared resource links are not reviewed or endorsed. Pal chats stay in the browser and are not saved.",
    stack: ["React 19", "TypeScript", "Vite", "Supabase", "PostgreSQL", "Gemini", "Vercel", "GitHub Actions"],
    team: "Founded and built by Samalani Maluwa",
    image: {
      src: "assets/projects/unipeers",
      alt: "UniPeers sign-in page with university email and password fields beside a green welcome panel",
      caption: "Sign-in screen of the live app"
    },
    featured: true,
    caseStudy: "projects/unipeers.html",
    links: {
      live: "https://unipeersapp.vercel.app",
      repo: ""
    },
    show: true
  },
  {
    id: "askthuso",
    title: "AskThuso",
    status: "hackathon",
    statusNote: "2nd place · prototype",
    context: "UNISA ICT Agentic AI Hackathon · team project",
    year: 2026,
    summary:
      "An AI caseworker that investigates unallocated UNISA student payments. It checks a payment before anyone escalates it, names the failure mode it hit and what to do next, and hands finance staff a complete case when a person is needed.",
    highlights: [
      "A five-stage payment investigation with seven possible outcomes, run as a durable Temporal workflow",
      "A scheduled agent that works the unallocated payment pool every working day at 06:00",
      "Rules decide every money outcome; the language model (Groq) reads documents and writes the wording",
      "An authority model with live policy switches, so autonomous posting can be turned into drafts for a person",
      "Working-day arithmetic that knows public holidays and the university shutdown, and a hash-chained audit log"
    ],
    honesty:
      "Prototype and team project. There is no public repository or live link yet. Every student, payment and document in the demo is fictional; the banking file, mailbox and student system are simulated.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Python", "FastAPI", "Temporal", "PostgreSQL", "Supabase", "Groq", "Docker"],
    team: "Built as a team",
    image: {
      src: "assets/projects/askthuso",
      alt: "AskThuso Autonomous Operations console: 14 actions taken without a person, an agent activity log, and switches for what the agent may do alone",
      caption: "Autonomous Operations console after one daily cycle, running locally with fictional data"
    },
    featured: true,
    caseStudy: "projects/askthuso.html",
    links: { live: "", repo: "" },
    show: true
  },
  {
    id: "thutovest",
    title: "ThutoVest",
    status: "hackathon",
    statusNote: "Prototype with demo data",
    context: "FNB App of the Year Hackathon 2026 · Team Thuto",
    year: 2026,
    summary:
      "Helps a South African matric student plan from course choice to first year: a personal plan, early warnings, a funding-gap view, and verified sponsors who pay the institution directly. Students low on data can follow along on WhatsApp.",
    highlights: [
      "Personal plan with one next best action, and course matches by field, APS, budget and province",
      "Risk Radar warnings and a Funding Gap Solver covering NSFAS, ISFAP, Funza Lushaka, university aid and loans",
      "Sponsor portal with ranked candidates, offers, document review, and payment that only goes to the institution",
      "Fair-funding and under-18 guardian-consent rules enforced on the server",
      "WhatsApp bot on the Twilio sandbox, answering from a fixed demo student profile"
    ],
    honesty:
      "Prototype. Every sponsor, student and award is fictional and labelled as demo data. Identity checks, bank checks and payments are simulated. The GitHub repository is private.",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS 4", "Supabase", "PostgreSQL", "Edge Functions", "Twilio WhatsApp", "Vercel"],
    team: "Team Thuto: Samalani Maluwa, Reshoketswe Makhura and Tebogo Sasa",
    image: {
      src: "assets/projects/thutovest",
      alt: "ThutoVest home page: \"From I want to study to I can graduate\", beside a demo student's pathway with a funding gap of R92,400",
      caption: "Home page of the live demo"
    },
    caseStudy: "projects/thutovest.html",
    links: {
      live: "https://thutovest.vercel.app",
      repo: ""
    },
    show: true
  },
  {
    id: "cms-tutorials",
    title: "CMS Tutorials",
    status: "completed",
    statusNote: "Live tutoring-centre app",
    context: "Lead developer · tutoring-centre management for Grades 9–12",
    year: "December 2026 – January 2027",
    summary:
      "I led the design and development of this tutoring-centre app for learners, parents and teachers. It keeps learner records, creates monthly fees, records payments, and lets families pay online through Peach Payments in sandbox mode.",
    highlights: [
      "Learner records for Grades 9–12, with automatic monthly fees and overdue status worked out on the server",
      "Teacher-entered EFT, debit-order and cash payments, plus Peach Payments hosted checkout in sandbox",
      "Attendance check-in tied to the class timetable, and a fee lock when a learner is overdue",
      "In-app notifications and optional phone notifications for class reminders and payment requests",
      "FastAPI backend, React web app, Neon Postgres, Docker, and one Render service that serves both"
    ],
    honesty:
      "Live on Render. Online payments use the Peach Payments sandbox, so no real card charges are taken. The GitHub repository is private.",
    stack: ["React", "TypeScript", "Vite", "Python", "FastAPI", "Neon Postgres", "Peach Payments", "Docker", "Render", "Vitest"],
    team: "Lead developer: Samalani Maluwa",
    caseStudy: "projects/cms-tutorials.html",
    image: {
      src: "assets/projects/cms-tutorials",
      alt: "CMS Tutorials split view: a learner home with January fees paid, and the staff dashboard with monthly revenue, outstanding fees and extension requests, using fictional demo data",
      caption: "Learner home and staff dashboard, from a local copy with fictional sample data"
    },
    links: {
      live: "https://cms-tutorials.onrender.com",
      repo: ""
    },
    show: true
  },
  {
    id: "hlelaplan",
    title: "HlelaPlan",
    status: "hackathon",
    statusNote: "Hackathon MVP · demo data",
    context: "Grok Bot × WeThinkCode hackathon · team of 5",
    year: 2026,
    summary:
      "A WhatsApp-first assistant for spaza shop owners. The owner records sales, credit and stock, and HlelaPlan keeps the stock, credit book and cash-up in order, with a dashboard that shows the same shop.",
    highlights: [
      "Shop actions for sales, stock counts, deliveries, credit, payments, reminders, cash-up and a wholesaler list",
      "Rules that stop overselling, overpaying a debt, and recording the same message twice",
      "Autopilot checks for a morning briefing, overdue credit, a simulated power warning and the closing cash-up",
      "WhatsApp-style phone view and a web dashboard that share the same conversation",
      "Vitest coverage for the money, stock, credit and autopilot rules"
    ],
    honesty:
      "Hackathon MVP with made-up shop data. Grok and the Twilio WhatsApp integration are wired in the code, but they were not fully tested and should not be treated as a production service.",
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Zod", "Vitest", "Inngest"],
    team: "Built with a team of 5",
    image: {
      src: "assets/projects/hlelaplan",
      alt: "HlelaPlan dashboard for Thandi's Spaza Shop, showing cash received, credit owed and a low-stock count",
      caption: "Dashboard of the local demo, running with fictional shop data and the mock agent"
    },
    links: {
      live: "",
      repo: "https://github.com/SamkiDev/hlelaplan"
    },
    show: true
  },
  {
    id: "everyday",
    title: "Everyday",
    status: "prototype",
    statusNote: "Personal organiser · demo mode without a database",
    context: "Built for myself and a few friends",
    year: 2026,
    summary:
      "I built Everyday for myself and a few friends. I get busy and forget things, so it keeps today's plan, money, studies, notes, goals and habits in one place.",
    highlights: [
      "Today, Tasks, Money, Studies, Journal and Goals screens, with light and dark modes",
      "Signed-in accounts through Neon Auth, with every data query limited to that user",
      "Group savings goals with invite links, where each member logs only their own contributions",
      "Optional Gemini rewrite of the daily summary; if the key is missing, the local summary stays",
      "Installable web app shell, hosted as a Node service on Render"
    ],
    honesty:
      "Without a database the app runs as a labelled demo. Shared habit streaks, bank connections and offline editing are not in this version. The repository is private.",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS 4", "Hono", "Neon Postgres", "Neon Auth", "Gemini", "Render"],
    team: "Built by Samalani Maluwa",
    image: {
      src: "assets/projects/everyday",
      alt: "Everyday Today screen for a demo student, with today's tasks, COS2614 and MAT2611 deadlines, habit streaks, weekly spending in rands, and goals",
      caption: "Today screen of a demo account on the live app"
    },
    links: { live: "https://everyday-xt0m.onrender.com", repo: "" },
    show: true
  },
  {
    id: "thengesa",
    title: "Thengesa",
    status: "prototype",
    statusNote: "In development · not deployed",
    context: "Personal project",
    year: 2026,
    summary:
      "A phone-first business assistant for spaza shops and small township retailers. It turns recorded sales, expenses and stock purchases into plain-language decisions: what to restock, how much cash that needs, and which products are losing money.",
    highlights: [
      "Record sales (cash or digital), running expenses and stock purchases from a phone",
      "Insights for low stock, products sold below cost, sales trends and unusual expenses, each with a \"Show the working\" panel",
      "A 7-day restock list with the estimated cash needed",
      "Says so when there is too little data, instead of guessing",
      "On-device accounts and a separate database per business; money kept in whole cents"
    ],
    honesty:
      "Not deployed yet. Records stay on one device with no backup or export so far. The demo shop and its prices are fictional. The repository is private.",
    stack: ["React 19", "TypeScript", "Vite", "IndexedDB", "Web Crypto"],
    image: {
      src: "assets/projects/thengesa",
      alt: "Three phone screens from the Thengesa demo shop: a restock plan needing R2,067.16, today's sales of R212.34, and the stock list with days of stock left",
      caption: "Restock plan, home and stock screens in the demo shop"
    },
    links: { live: "", repo: "" },
    show: true
  },
  {
    id: "evans-photography",
    title: "Evans Photography",
    status: "completed",
    statusNote: "Client website · launch steps pending",
    context: "Website for a photography studio in Alberton",
    year: 2026,
    summary:
      "A fast static website for a photography studio: a filterable portfolio, services with starting prices, and a booking form that prepares a WhatsApp message.",
    highlights: [
      "Portfolio filters, with a photo shown only once the owner (and a parent, for children) has given permission",
      "Booking form that prepares a WhatsApp message with only the details filled in; it never claims a booking is confirmed",
      "Photos converted to WebP in two sizes; security headers and caching set for Cloudflare hosting",
      "Playwright tests and screenshots at six screen sizes"
    ],
    honesty:
      "Built and hosted on Cloudflare. The custom domain, real reviews and the privacy notice review are still to do before launch. The repository is private.",
    stack: ["HTML", "CSS", "JavaScript", "Cloudflare", "Playwright"],
    image: {
      src: "assets/projects/evans-photography",
      alt: "Evans Photography \"Book a Session\" section with WhatsApp and call buttons, FAQs and a booking form",
      caption: "The booking section"
    },
    links: { live: "", repo: "" },
    show: true
  },
  {
    id: "buhle-park-secondary",
    title: "Buhle Park Secondary School website",
    status: "prototype",
    statusNote: "Demonstration · not approved by the school",
    context: "Proposed website for a Germiston high school",
    year: 2026,
    summary:
      "A proposed school website with news, events, a photo gallery, admissions and contact pages, a Speak up page for anonymous reports, and a staff dashboard.",
    highlights: [
      "Staff dashboard built with Payload CMS: enquiries, news, events, newsletters and photos, with roles for administrators, editors and teachers",
      "Anonymous Speak up reports with case codes, visible only to the safeguarding officer (or the SGB chair for reports about staff)",
      "A photo stays hidden until someone confirms it shows no identifiable learners, or that consent was given",
      "Playwright tests with automated accessibility checks"
    ],
    honesty:
      "Demonstration build. The school has not approved it as its official site. Forms on the public demo run in demonstration mode. The repository is private.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Payload CMS 3", "PostgreSQL", "Playwright"],
    image: {
      src: "assets/projects/buhle-park-secondary",
      alt: "Proposed Buhle Park Secondary School home page with the school name and motto over a photo of the school building, under a demonstration-website banner",
      caption: "Home page of the demonstration build"
    },
    links: {
      live: "https://buhleparksecondary.vercel.app",
      repo: ""
    },
    show: true
  },
  {
    id: "clinicflow-ai",
    title: "ClinicFlow AI",
    status: "concept",
    statusNote: "Not started yet",
    context: "Huawei Innovation Challenge",
    year: 2026,
    summary:
      "A planned entry for the Huawei Innovation Challenge. The build has not started yet; this card will grow as the work does.",
    highlights: [],
    honesty: "Concept only. There is no code or demo yet.",
    stack: [],
    links: { live: "", repo: "" },
    show: true
  }
];
