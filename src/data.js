// All portfolio content lives here. Edit this file to update the site.

// The site's base path ('/' or '/MyPortfolio/' on GitHub Pages, set in vite.config.js). Every file in public/ is linked through it.
const BASE = import.meta.env.BASE_URL

export const profile = {
  name: 'Hasan Mawassi',
  short: 'Hasan',
  roles: ['Software Engineer', 'Full-Stack Developer', 'Backend Engineer', 'AI Systems Developer'],
  location: 'Beirut, Lebanon',
  email: 'hasanmawassi0@gmail.com',
  phone: '+961 70 126 701',
  phoneHref: 'tel:+96170126701',
  github: 'https://github.com/Hasan-Mawassi',
  linkedin: 'https://www.linkedin.com/in/hasan-mawassi/',
  cv: `${BASE}Hasan-Mawassi-CV.pdf`,
  photo: `${BASE}hasan.jpg`,
  // The workstation photo (16:9, 1672×941). The hero now shows the code editor; the contact scene still uses this image.
  heroImage: `${BASE}hero/workstation.jpg`,
}

export const stages = [
  { id: 'entrance', n: '01', label: 'Home' },
  { id: 'about', n: '02', label: 'About' },
  { id: 'experience', n: '03', label: 'Experience' },
  { id: 'stack', n: '04', label: 'Skills' },
  { id: 'projects', n: '05', label: 'Projects' },
  { id: 'process', n: '06', label: 'Process' },
  { id: 'contact', n: '07', label: 'Contact' },
]

/** A section's number ('01', '02'…), taken from the list above so the tags always match the rail. */
export const stageNo = (id) => stages.find((s) => s.id === id)?.n

// Scene 06. image: the generated closing scene (for example /contact/workstation.jpg, 16:9).
// While it is null, the section returns to the hero image.
export const contact = {
  title: 'Let’s Build Something Great Together',
  sub: 'Have an idea? Let’s turn it into reality.',
  image: null,
  imageWidth: 1672,
  imageHeight: 941,
  imageAlt: 'Hasan Mawassi at his workstation at night, the city skyline behind him',
}

export const about = {
  title: 'Turning Ideas into Real-World Solutions',
  intro:
    'I’m Hasan Mawassi, a Software Engineer focused on building scalable applications, robust backend systems, and AI-powered solutions.',
  detail:
    'I studied computer science at LIU, and my first production system now serves more than 12,000 citizens in South Lebanon.',
  portrait: `${BASE}hasan-cutout.webp`,
}

export const qualities = [
  {
    icon: 'code',
    title: 'Problem Solver',
    text: 'I turn messy workflows into clear data models and APIs.',
  },
  {
    icon: 'bulb',
    title: 'Continuous Learner',
    text: 'From Laravel to LangChain, I learn what each problem needs.',
  },
  {
    icon: 'team',
    title: 'Collaborative Engineer',
    text: 'Documented APIs and clean handoffs that teams can build on.',
  },
]

export const stack = {
  title: 'A Modern Engineering Toolkit',
  intro: 'Five layers that I combine into complete systems, from the interface to the database to the deploy.',
  // Optional generated illustration of the central platform (transparent PNG/WebP),
  // e.g. '/stack/platform.webp'. Leave null to use the platform drawn in CSS.
  platformImage: null,
}

export const layers = [
  {
    id: 'ai',
    label: 'Retrieval and models',
    name: 'AI & ML',
    summary: 'Retrieval pipelines and multi-provider AI with automatic fallback.',
    tools: ['LangChain', 'RAG', 'OpenAI API', 'Gemini', 'Groq', 'Ollama'],
  },
  {
    id: 'frontend',
    label: 'Interfaces',
    name: 'Frontend',
    summary: 'Dashboards, portals and patient apps people use every day.',
    tools: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux'],
  },
  {
    id: 'backend',
    label: 'APIs and services',
    name: 'Backend',
    summary: 'REST APIs with role-based access, validation and docs.',
    tools: ['Node.js', 'Express.js', 'NestJS', 'Laravel'],
  },
  {
    id: 'data',
    label: 'Data architecture',
    name: 'Databases',
    summary: 'Relational models for real records, and vector stores for AI search.',
    tools: ['PostgreSQL', 'MySQL', 'Prisma ORM', 'ChromaDB'],
  },
  {
    id: 'devops',
    label: 'Build and deploy',
    name: 'DevOps',
    summary: 'Containers, pipelines and cloud deploys.',
    tools: ['Docker', 'AWS', 'GitHub Actions', 'CI/CD'],
  },
]

export const languages = ['Java', 'JavaScript', 'TypeScript', 'PHP']

export const experienceIntro = {
  title: 'From the Classroom to Production',
  intro: 'Where I studied and trained, and the work where I put it to use.',
}

// Shown side by side in the Experience section.
export const experience = [
  {
    role: 'Software Engineer (project-based)',
    org: 'Municipality E-Governance System, Aitaroun',
    place: 'South Lebanon',
    period: 'Aug 2024 – Apr 2025',
    points: [
      'Designed and built a municipality management platform serving 12,000+ citizens, cutting transaction time by 90%.',
      'Built role-based access control with page-level and field-level permissions, using JWT across every module.',
      'Built citizen and employee modules with relational data, full CRUD and multi-address support.',
      'Automated pre-filled official PDFs with pdf-lib, removing 80% of manual paperwork.',
    ],
  },
  {
    role: 'Full Stack Software Engineering ',
    org: 'SE Factory',
    period: '3 months, completed May 2025',
    kind: 'Internship',
    points: [
      'Built the frontend and backend of full-stack web applications.',
      'Packaged services with Docker and set up CI/CD pipelines.',
      'Deployed and hosted the applications I built.',
    ],
    // The internship's final project: shown as a link that opens its case study (an id from projects).
    project: { id: 'clinic', label: 'Final project' },
    tags: ['Frontend', 'Backend', 'Docker', 'CI/CD', 'Hosting'],
  },
]

// Education and training timeline, oldest first. current: still in progress (its dot pulses).
export const education = [
  { title: 'The Complete Web Development Bootcamp', org: 'Udemy', date: 'Jun 2024', kind: 'Certificate' },
  {
    title: 'BSc in Computer Science',
    org: 'Lebanese International University GPA 3.93/4',
    date: 'Mar 2025',
    kind: 'Degree',
  },
  {
    title: 'Full Stack Software Engineer (3-month training)',
    org: 'SE Factory',
    date: 'May 2025',
    kind: 'Certificate',
  },
  { title: 'Masters Degree (M1)', org: 'Lebanese University', date: 'Sep 2026', kind: 'In progress', current: true },
]

export const spoken = ['Arabic (native)', 'English (professional)']

export const projectsIntro = {
  title: 'Building Impact Through Code',
  intro:
    'Six systems I designed and built end to end, from the database to the deploy. Browse them here, then open any case study for the full story.',
}

// screenshot: a real screenshot for the project screen, either a path (16:10 works best) or
//   { src, srcSet, width, height, alt, fit: 'contain', background } for other shapes.
//   Until set, the screen shows a drawn preview of the interface.
// repo: the project's GitHub URL. Until set, the case study links to the GitHub profile.
// client: true for client work whose code is private: the case study ends on the live site instead.
// demo: optional live demo URL, shown as a link in the case study; demoLabel renames that link.
// summary: optional short text for the slider; the case study always uses built.
// features: optional [{ title, text }] shown as "What it does" in the case study.
// gallery: optional groups of real screenshots for the case study.
//   layout 'viewer' replaces the single screen at the top (ratio: its frame shape); the others sit after
//   'overview', 'architecture' or 'challenges'. An item with demo plays a GIF on request, or a video
//   with kind: 'video'. In phones/diagrams/shots a demo item opens the lightbox and plays there.
//   Nothing downloads before Play.
//   layout 'code' shows real excerpts instead, for a project with no screens: items { title, code, file?,
//   caption?, wide?, wrap? (prose that wraps) }; steps: true numbers them as one sequence. top and bottom crop the browser bar baked into
//   the recording; the item's own srcis a poster cropped the same way.
const CLINIC = `${BASE}projects/SmartClinic/optimized`
const CLINIC_DEMO = `${BASE}projects/SmartClinic/readme/demo`
const PULSE = `${BASE}projects/PulseTrack/optimized`
const RAG = `${BASE}projects/RAG/optimized`
const RAG_DEMO = `${BASE}projects/RAG/readme/demo`
const SHAHABI = `${BASE}projects/Shahabi/optimized`
const EGOV = `${BASE}projects/Aitaroun/optimized`

export const projects = [
  {
    id: 'pulsetrack',
    name: 'PulseTrack',
    kind: 'Remote patient monitoring',
    featured: true,
    preview: 'pulse',
    screenshot: {
      src: `${PULSE}/dashboard.webp`,
      srcSet: `${PULSE}/dashboard-sm.webp 800w, ${PULSE}/dashboard.webp 1600w`,
      width: 1600,
      height: 729,
      fit: 'contain',
      background: '#f9fafb',
      alt: 'PulseTrack clinic overview: patient, dispatch, completion and high-risk KPI cards, the risk band chart and assessment progress',
    },
    repo: null,
    demo: 'https://pulse-track-uchs.vercel.app/',
    tagline: 'Remote monitoring for diabetes care, with FHIR R4 sync and AI-written clinical summaries.',
    summary:
      'A Next.js platform where clinicians manage diabetic patients, email self-assessments, import lab results, sync with a national FHIR R4 server and get AI-written patient summaries.',
    problem:
      'Clinics following diabetic patients between visits juggle questionnaires, lab results and the national health record in separate places. Clinicians need one view of each patient’s risk and trends, records that reach the national FHIR server without retyping, and summaries they can trust.',
    built:
      'A full-stack platform on the Next.js App Router. Clinicians manage patients, email DSMA-8 self-assessments through single-use links, and import lab results from CSV with a row-by-row validation report. Patients and observations sync both ways with a national HAPI FHIR R4 server, clinic and patient dashboards chart risk and trends, and an AI assistant writes structured summaries from local data only. Built for the Capadev Software Engineer Challenge.',
    features: [
      {
        title: 'Patient management',
        text: 'Create, edit, search and page through patients, with unique MRN checks, Zod validation and optimistic updates.',
      },
      {
        title: 'Self-assessments by email',
        text: 'DSMA-8 questionnaires go out through Resend as single-use links that expire after 7 days; the score and risk band are worked out on submit.',
      },
      {
        title: 'Lab results from CSV',
        text: 'Every row is checked for missing fields, unknown MRNs or test codes, bad or future dates, duplicates and numbers. Valid rows import; the rest come back with reasons.',
      },
      {
        title: 'FHIR R4 sync',
        text: 'Patients and observations push to the national HAPI FHIR server with retries and a sync status, and a patient’s history can be pulled back by MRN.',
      },
      {
        title: 'Clinic and patient dashboards',
        text: 'KPIs, risk distribution and workflow progress for the clinic; glucose, HbA1c and score trends against reference ranges for each patient.',
      },
      {
        title: 'AI patient summary',
        text: 'A summary, concerns and recommendations from local data only, written by Gemini with Groq as the fallback.',
      },
    ],
    stack: [
      'Next.js 15',
      'TypeScript',
      'Tailwind CSS',
      'Prisma',
      'PostgreSQL (Neon)',
      'Auth.js',
      'Resend',
      'LangChain',
      'Gemini',
      'Groq',
      'FHIR R4',
    ],
    architecture: [
      { name: 'Clinician app', detail: 'Next.js App Router with React, Tailwind CSS, shadcn/ui and Recharts' },
      { name: 'Server Actions and route handlers', detail: 'Auth.js sessions; every request validated with Zod' },
      { name: 'Services and repositories', detail: 'Business logic over a repository layer, with Prisma underneath' },
      { name: 'Data', detail: 'PostgreSQL on Neon: clinicians, patients, assessments and lab results' },
      { name: 'FHIR sync service', detail: 'Patient and observation mappers with a FHIR client for HAPI FHIR R4' },
      { name: 'AI engine', detail: 'LangChain orchestrator with context and risk tools, then Gemini or Groq' },
      { name: 'Email and hosting', detail: 'Resend for assessment links; deployed on Vercel' },
    ],
    choices: [
      { tech: 'Next.js App Router', why: 'Frontend and backend in one app, with Server Actions and streaming.' },
      {
        tech: 'Prisma + PostgreSQL',
        why: 'Type-safe queries and solid migrations, with first-class TypeScript support.',
      },
      { tech: 'LangChain', why: 'One interface over two providers, with prompt templates and structured output.' },
      { tech: 'Repository pattern', why: 'Database logic in one place, so services stay clean and easy to test.' },
      { tech: 'HAPI FHIR R4', why: 'The national health platform’s standard, so records move without retyping.' },
      { tech: 'Resend', why: 'Delivers the tokenized, single-use assessment links to patients.' },
    ],
    challenges: [
      {
        title: 'Keeping two records in step',
        text: 'Patients are created on the FHIR server with a conditional POST (If-None-Exist), so a retry never makes a duplicate. Each lab result tracks PENDING, SYNCED or FAILED, and pulling a history follows Bundle pages and upserts locally.',
      },
      {
        title: 'Imports that explain themselves',
        text: 'A CSV imports partially by design: valid rows go in, and every rejected row comes back with its reasons, from unknown MRNs to duplicates already stored.',
      },
      {
        title: 'AI that does not invent data',
        text: 'Rule-based risk analysis runs before the model; the prompt forbids diagnosing or inventing values; output is checked against a Zod schema at low temperature, and Groq takes over if Gemini fails.',
      },
    ],
    gallery: [
      {
        id: 'product',
        layout: 'viewer',
        ratio: 1917 / 874,
        items: [
          {
            title: 'Product walkthrough',
            caption:
              "A recorded tour of the live app: the clinic overview, a patient's glucose and HbA1c trends with the AI summary, a DSMA-8 assessment sent by email, a lab CSV import, the patient's questionnaire and the updated dashboard.",
            src: `${PULSE}/walkthrough.webp`,
            thumb: `${PULSE}/walkthrough-thumb.webp`,
            width: 852,
            height: 390,
            alt: 'Patient page for Ziad Fakhoury with the latest glucose and HbA1c and an AI clinical summary of concerns and recommendations',
            demo: {
              kind: 'video',
              // a fast-start copy of readme/pulsetrackDemo.mp4, so it can play before it has fully downloaded
              src: `${PULSE}/walkthrough.mp4`,
              width: 852,
              height: 480,
              top: 74,
              bottom: 16,
              label: 'Play the walkthrough',
              length: '1 min 25 s',
              note: 'no sound',
              size: '8.3 MB',
            },
          },
          {
            title: 'Clinic overview',
            caption:
              'KPI cards, the risk band split from completed DSMA-8 assessments, and assessment progress, filtered by date range.',
            src: `${PULSE}/dashboard.webp`,
            srcSet: `${PULSE}/dashboard-sm.webp 800w, ${PULSE}/dashboard.webp 1600w`,
            thumb: `${PULSE}/dashboard-thumb.webp`,
            width: 1600,
            height: 729,
            alt: 'Clinic overview dashboard with KPI cards, a risk band donut chart and assessment workflow progress bars',
          },
          {
            title: 'Lab CSV import',
            caption:
              'The import report: 10 rows, 4 imported, 6 rejected, each with its reason, such as a missing value, a malformed date or a duplicate.',
            src: `${PULSE}/csv-import.webp`,
            thumb: `${PULSE}/csv-import-thumb.webp`,
            width: 1600,
            height: 734,
            alt: 'Import summary report with total, imported and rejected counts and a table of rejected rows with reasons',
          },
          {
            title: 'Error state',
            caption:
              'When the KPI summary fails to load, the card says so and offers a retry, while the charts keep their loading skeletons.',
            src: `${PULSE}/error-state.webp`,
            thumb: `${PULSE}/error-state-thumb.webp`,
            width: 1600,
            height: 669,
            alt: 'Clinic overview showing an unable to load clinic metrics message with a retry button above chart skeletons',
          },
          {
            title: 'Sign in',
            caption: 'Clinician sign-in with Auth.js; a wrong email or password gets a clear message.',
            src: `${PULSE}/sign-in.webp`,
            thumb: `${PULSE}/sign-in-thumb.webp`,
            width: 1600,
            height: 732,
            alt: 'PulseTrack portal sign-in form showing an invalid email or password message',
          },
        ],
      },
      {
        id: 'pulse-design',
        layout: 'diagrams',
        after: 'architecture',
        title: 'System design',
        text: 'The production setup on Vercel, the database schema, and how clinical data moves between PulseTrack and the national FHIR R4 platform.',
        items: [
          {
            title: 'Production architecture',
            caption:
              'Client, the Next.js app on Vercel, Neon PostgreSQL, the AI engine, and Resend, FHIR, Gemini and Groq as outside services.',
            src: `${PULSE}/system-architecture.webp`,
            full: `${PULSE}/system-architecture-full.webp`,
            width: 900,
            height: 876,
            fullWidth: 1446,
            fullHeight: 1407,
            alt: 'PulseTrack production cloud architecture diagram',
          },
          {
            title: 'Data model',
            caption: 'Clinician, Patient, Assessment and LabResult, with assessment and sync statuses as enums.',
            src: `${PULSE}/data-model.webp`,
            full: `${PULSE}/data-model-full.webp`,
            width: 900,
            height: 810,
            fullWidth: 2400,
            fullHeight: 2159,
            alt: 'Prisma schema diagram with Clinician, Patient, Assessment and LabResult models and the AssessmentStatus and SyncStatus enums',
          },
          {
            title: 'FHIR integration',
            caption:
              'The app, the FHIR services and mappers, repositories and FHIR client, plus four sync flows: create, update, CSV upload and history pull.',
            src: `${PULSE}/fhir-integration.webp`,
            full: `${PULSE}/fhir-integration-full.webp`,
            width: 1700,
            height: 1148,
            fullWidth: 1968,
            fullHeight: 1329,
            wide: true,
            alt: 'Clinical data integration architecture diagram with synchronization flows A to D',
          },
        ],
      },
    ],
  },
  {
    id: 'rag',
    name: 'RAG System',
    kind: 'Document intelligence',
    date: 'Mar 2026',
    preview: 'rag',
    screenshot: {
      src: `${RAG}/web-chat.webp`,
      srcSet: `${RAG}/web-chat-sm.webp 640w, ${RAG}/web-chat.webp 1278w`,
      width: 1278,
      height: 888,
      fit: 'contain',
      background: '#ffffff',
      alt: 'RAG Assistant chat: an answer about an uploaded CV with five numbered sources, running on the local Ollama model',
    },
    repo: 'https://github.com/Hasan-Mawassi/RAG-System',
    tagline: 'Chat with your own PDFs: grounded answers with sources, from a local or a cloud model.',
    summary:
      'A deployed RAG system: upload PDFs into a chat, ask questions, and get streamed answers with numbered sources from a local Ollama model or Groq in the cloud.',
    problem:
      'Long PDFs are slow to search by hand, and a general chatbot answers from what it was trained on, not from your files. Answers need to come from your own documents, show where they came from, and stay on your own server when the files are private.',
    built:
      'A deployed retrieval-augmented generation system. Each chat has its own PDFs: their text is extracted, split into overlapping chunks, embedded with nomic-embed-text and stored in ChromaDB. A question retrieves the closest chunks from that chat’s documents only, and the answer streams back token by token with numbered sources. Every conversation can run on a local model through Ollama or on Groq in the cloud.',
    features: [
      {
        title: 'Documents per chat',
        text: 'Upload PDFs into a conversation; retrieval only searches the files linked to it.',
      },
      {
        title: 'Answers with sources',
        text: 'Numbered citations open the exact chunk each answer came from, and can be hidden.',
      },
      {
        title: 'Local or cloud model',
        text: 'Ollama runs qwen2:1.5b inside the stack with no outside calls; Groq runs Llama 3.1 in the cloud. Picked per conversation.',
      },
      {
        title: 'Streaming',
        text: 'Answers arrive token by token over Server-Sent Events, or as one JSON reply when streaming is off.',
      },
      { title: 'Adjustable retrieval', text: 'Top-K from 1 to 10 sets how many chunks each answer draws on.' },
      {
        title: 'Accounts and history',
        text: 'JWT sign-in with refresh tokens; chats, messages and sources are kept in PostgreSQL and can be exported.',
      },
    ],
    stack: [
      'React (Vite)',
      'NestJS',
      'LangChain',
      'PostgreSQL',
      'ChromaDB',
      'Ollama',
      'Groq',
      'Docker',
      'GitHub Actions',
      'Azure',
    ],
    architecture: [
      { name: 'Upload', detail: 'PDFs attached to a chat through the NestJS API' },
      { name: 'Extract and chunk', detail: 'Text extracted, then split into overlapping chunks' },
      { name: 'Embed and store', detail: 'nomic-embed-text vectors in ChromaDB' },
      { name: 'Retrieve', detail: 'Top-K (1 to 10) nearest chunks from the chat’s own documents' },
      { name: 'Generate', detail: 'Ollama (qwen2:1.5b) locally, or Groq in the cloud' },
      { name: 'Respond', detail: 'Streamed over SSE or returned as JSON, with numbered sources' },
      { name: 'Persist', detail: 'Users, chats, messages and their sources in PostgreSQL' },
    ],
    choices: [
      {
        tech: 'NestJS',
        why: 'One structured backend for auth, users, documents, chats and the RAG pipeline, documented with Swagger.',
      },
      {
        tech: 'ChromaDB + nomic-embed-text',
        why: 'Embeddings and vector search run inside the stack and persist in a Docker volume, with no outside service.',
      },
      {
        tech: 'Ollama + Groq',
        why: 'A small local model keeps documents on the server; Groq is there when an answer needs a larger, faster model.',
      },
      { tech: 'Server-Sent Events', why: 'One-way token streaming from server to browser over plain HTTP.' },
      { tech: 'PostgreSQL', why: 'Users, chats, document links, messages and their sources as relational data.' },
      {
        tech: 'Docker, GitHub Actions, Azure',
        why: 'Five services in one Compose file; each push to main is tested, built into images and deployed to an Azure VM.',
      },
    ],
    challenges: [
      {
        title: 'Keeping chats apart',
        text: 'Documents link to chats through a ChatDocument table, so a question only searches the files attached to its own conversation.',
      },
      {
        title: 'Two ways to answer',
        text: 'The same pipeline replies as one JSON answer on /api/rag/query or token by token over SSE on /api/rag/stream, and either way the sources are saved with the message.',
      },
      {
        title: 'Switching models per chat',
        text: 'Each chat stores its model provider and model name, so one conversation can run on local Ollama and the next on Groq without a redeploy.',
      },
    ],
    gallery: [
      {
        id: 'product',
        layout: 'viewer',
        items: [
          {
            title: 'Chat with sources',
            caption:
              'An answer drawn from an uploaded CV, with five numbered sources. This chat runs on the local model, Ollama qwen2:1.5b.',
            src: `${RAG}/web-chat.webp`,
            srcSet: `${RAG}/web-chat-sm.webp 640w, ${RAG}/web-chat.webp 1278w`,
            thumb: `${RAG}/web-chat-thumb.webp`,
            width: 1278,
            height: 888,
            alt: 'RAG Assistant in light mode: the chats sidebar with an uploaded PDF, an answer about a CV, and five numbered source buttons',
          },
          {
            title: 'Streaming answer',
            caption:
              'Streaming is switched on in settings, then the answer arrives token by token from the local model, with its sources underneath.',
            src: `${RAG}/demo-stream.webp`,
            thumb: `${RAG}/demo-stream-thumb.webp`,
            width: 800,
            height: 556,
            alt: 'A streamed answer about a CV with its numbered sources, on the local Ollama model',
            demo: {
              src: `${RAG_DEMO}/chatstream.gif`,
              width: 800,
              height: 600,
              top: 37,
              bottom: 7,
              length: '48 s',
              size: '2.1 MB',
            },
          },
          {
            title: 'Cloud model',
            caption:
              'The same chat on Groq (llama-3.1-8b-instant). Opening a source shows the chunk of the PDF the answer came from.',
            src: `${RAG}/demo-groq.webp`,
            thumb: `${RAG}/demo-groq-thumb.webp`,
            width: 800,
            height: 367,
            alt: 'An answer from Groq with source 1 opened, showing the CV chunk it was drawn from',
            demo: {
              src: `${RAG_DEMO}/chatscreen.gif`,
              width: 800,
              height: 416,
              top: 49,
              bottom: 0,
              length: '30 s',
              size: '2.1 MB',
            },
          },
          {
            title: 'Settings',
            caption:
              'Auto-scroll, source documents, Top-K, dark mode, streaming, the model provider and model, and clearing or exporting data.',
            src: `${RAG}/web-settings.webp`,
            thumb: `${RAG}/web-settings-thumb.webp`,
            width: 1273,
            height: 889,
            alt: 'Settings dialog with chat, display and model options, and buttons to clear documents, clear history or export history',
          },
          {
            title: 'Dark mode',
            caption: 'The chat in dark mode, here running on Groq.',
            src: `${RAG}/web-chat-dark.webp`,
            thumb: `${RAG}/web-chat-dark-thumb.webp`,
            width: 1276,
            height: 888,
            alt: 'RAG Assistant in dark mode with answers, numbered sources and the Groq model selected',
          },
          {
            title: 'Settings in dark mode',
            caption: 'The same settings dialog in dark mode.',
            src: `${RAG}/web-settings-dark.webp`,
            thumb: `${RAG}/web-settings-dark-thumb.webp`,
            width: 1272,
            height: 886,
            alt: 'Settings dialog in dark mode',
          },
          {
            title: 'Sign in',
            caption: 'Sign-in screen. Sessions use JWT access and refresh tokens in secure cookies.',
            src: `${RAG}/web-signin.webp`,
            thumb: `${RAG}/web-signin-thumb.webp`,
            width: 1261,
            height: 876,
            alt: 'Welcome back sign-in form with email and password',
          },
          {
            title: 'Create account',
            caption: 'Account creation screen.',
            src: `${RAG}/web-signup.webp`,
            thumb: `${RAG}/web-signup-thumb.webp`,
            width: 1256,
            height: 873,
            alt: 'Create account form with email and password',
          },
        ],
      },
      {
        id: 'mobile',
        layout: 'phones',
        after: 'overview',
        title: 'On a phone',
        text: 'The same app on Android: chat, the chats and documents sidebar, a source preview, settings and sign-in.',
        items: [
          {
            title: 'Chat',
            src: `${RAG}/m-chat-sm.webp`,
            full: `${RAG}/m-chat.webp`,
            width: 300,
            height: 667,
            alt: 'Mobile chat: questions about an articles PDF answered with numbered sources',
          },
          {
            title: 'Chats and documents',
            src: `${RAG}/m-sidebar-sm.webp`,
            full: `${RAG}/m-sidebar.webp`,
            width: 300,
            height: 667,
            alt: 'Mobile sidebar listing chats, the PDF upload area and an uploaded file',
          },
          {
            title: 'Source preview',
            src: `${RAG}/m-citation-sm.webp`,
            full: `${RAG}/m-citation.webp`,
            width: 300,
            height: 667,
            alt: 'Mobile chat with a source opened, showing the PDF chunk behind the answer',
          },
          {
            title: 'Settings',
            src: `${RAG}/m-settings-sm.webp`,
            full: `${RAG}/m-settings.webp`,
            width: 300,
            height: 667,
            alt: 'Mobile settings with Top-K, display options and Groq selected as the model provider',
          },
          {
            title: 'Sign in',
            src: `${RAG}/m-signin-sm.webp`,
            full: `${RAG}/m-signin.webp`,
            width: 300,
            height: 667,
            alt: 'Mobile sign-in screen',
          },
          {
            title: 'Create account',
            src: `${RAG}/m-signup-sm.webp`,
            full: `${RAG}/m-signup.webp`,
            width: 300,
            height: 667,
            alt: 'Mobile account creation screen',
          },
        ],
      },
      {
        id: 'design',
        layout: 'diagrams',
        after: 'architecture',
        title: 'System design',
        text: 'How the containers, the RAG pipeline and the two model engines connect, and the PostgreSQL schema behind chats, documents and sources.',
        items: [
          {
            title: 'System design',
            caption:
              'Containers, the upload and question paths, the JSON or SSE response switch, and the local and cloud model engines.',
            src: `${RAG}/system-design.webp`,
            full: `${RAG}/system-design-full.webp`,
            width: 1400,
            height: 796,
            fullWidth: 3600,
            fullHeight: 2047,
            alt: 'System design diagram: user, React frontend, NestJS backend with the RAG pipeline, PostgreSQL and ChromaDB containers, and Ollama and Groq engines',
          },
          {
            title: 'Data model',
            caption:
              'Users, documents and chat sessions, linked through ChatDocument; every message keeps its sources.',
            src: `${RAG}/data-model.webp`,
            full: `${RAG}/data-model-full.webp`,
            width: 1100,
            height: 816,
            fullWidth: 2200,
            fullHeight: 1633,
            alt: 'Database diagram with User, ChatSession, Document, ChatDocument, ChatMessage and MessageSources tables',
          },
        ],
      },
      {
        id: 'delivery',
        layout: 'shots',
        after: 'challenges',
        title: 'Delivery and API',
        text: 'Every push to main runs the GitHub Actions workflow, and the NestJS API is documented with Swagger.',
        items: [
          {
            title: 'Deploy workflow',
            caption:
              'deploy.yml on push: build and test, build and push the Docker images, then deploy to the Azure VM.',
            src: `${RAG}/cicd.webp`,
            width: 928,
            height: 211,
            wide: true,
            alt: 'GitHub Actions run of deploy.yml with three passed jobs: Build and Test, Build and Push Docker Images, Deploy to Azure VM',
          },
          {
            title: 'RAG endpoints',
            caption: 'Upload, query, stream over SSE, chats, documents, stats and a health check.',
            src: `${RAG}/api-1-sm.webp`,
            full: `${RAG}/api-1.webp`,
            width: 860,
            height: 598,
            alt: 'Swagger page for the RAG System API listing the RAG endpoints',
          },
          {
            title: 'Users and authentication',
            caption: 'User management, plus register, login, refresh, me and logout.',
            src: `${RAG}/api-2-sm.webp`,
            full: `${RAG}/api-2.webp`,
            width: 860,
            height: 600,
            alt: 'Swagger lists of the Users and Authentication endpoints and the API schemas',
          },
          {
            title: 'Register',
            caption: 'Creates a user and signs them in by setting secure cookies.',
            src: `${RAG}/api-3-sm.webp`,
            full: `${RAG}/api-3.webp`,
            width: 860,
            height: 608,
            alt: 'Swagger detail of POST /api/auth/register with its request and response examples',
          },
          {
            title: 'Ask a question',
            caption:
              'Takes the question, model provider, model, Top-K and chat, and returns the answer with its sources.',
            src: `${RAG}/api-4-sm.webp`,
            full: `${RAG}/api-4.webp`,
            width: 860,
            height: 601,
            alt: 'Swagger detail of POST /api/rag/query with its request and response examples',
          },
        ],
      },
    ],
  },
  {
    id: 'clinic',
    name: 'Smart Clinic',
    kind: 'Healthcare platform',
    date: 'Sep 2025',
    preview: 'clinic',
    screenshot: {
      src: `${CLINIC}/dashboard.webp`,
      srcSet: `${CLINIC}/dashboard-sm.webp 800w, ${CLINIC}/dashboard.webp 1600w`,
      width: 1600,
      height: 764,
      fit: 'contain',
      background: '#ffffff',
      alt: 'Smart Clinic doctor dashboard with patient and appointment counts and charts of patients by month, gender and age',
    },
    repo: 'https://github.com/Hasan-Mawassi/SmartClinic',
    tagline: 'Book a doctor by typing or speaking to a chatbot, with a doctor portal and AI-written patient reports.',
    summary:
      'A Flutter app where patients book a doctor by typing or sending a voice note to an AI chatbot, and a React portal where doctors follow appointments, read patient analytics and generate an AI report for each patient.',
    problem:
      'Booking a doctor usually means call queues and forms, and before each visit a doctor has to pull what matters out of a patient’s history. Patients need a faster way to book, in English or Arabic, and doctors need the key facts about a patient at a glance.',
    built:
      'Three parts on one backend. Patients use a Flutter app to find a doctor and book by text or voice. Doctors use a React portal for appointments, prescriptions, vitals and analytics. An Express API runs the booking chatbot and the patient reports on GPT-4.1 through LangChain, with Whisper for voice. It ships in Docker to AWS EC2 through GitHub Actions, with separate staging and production servers.',
    features: [
      {
        title: 'Book by text',
        text: 'Patients ask the chatbot for open slots in plain words, such as “what are the available slots today?”, and book by replying with the number of a slot.',
      },
      {
        title: 'Book by voice',
        text: 'A voice note recorded in the app is transcribed with Whisper and answered by the same booking chatbot, in English or Arabic.',
      },
      {
        title: 'Slots from real schedules',
        text: 'Open slots come from the doctor’s working hours and slot length, minus the appointments already booked.',
      },
      {
        title: 'AI patient report',
        text: 'On a patient’s page the doctor generates a short report from chronic diseases, allergies, recent vitals and medications, with the key risks called out.',
      },
      {
        title: 'Doctor dashboard',
        text: 'Counts of patients, upcoming appointments, pending reports and today’s completed visits, with charts of patients by month, gender and age.',
      },
      {
        title: 'Medicines and health profile',
        text: 'Doctors add prescriptions and vitals. Patients see their medicines in the app, mark each dose as taken, and keep their chronic diseases and allergies up to date.',
      },
    ],
    stack: [
      'Flutter',
      'React',
      'Material UI',
      'Redux Toolkit',
      'Express.js',
      'Prisma',
      'PostgreSQL',
      'LangChain',
      'OpenAI GPT-4.1',
      'Whisper',
      'Jest',
      'Docker',
      'GitHub Actions',
      'AWS EC2',
    ],
    architecture: [
      { name: 'Patient app', detail: 'Flutter: text messages and recorded voice notes' },
      { name: 'Doctor portal', detail: 'React with Material UI charts and data grids' },
      { name: 'API', detail: 'Express 5 with JWT auth and validated requests' },
      { name: 'Speech to text', detail: 'Whisper transcribes each voice note' },
      { name: 'Booking chatbot', detail: 'GPT-4.1 calls LangChain tools to find and book slots' },
      { name: 'Data', detail: 'PostgreSQL through Prisma' },
      { name: 'Delivery', detail: 'Docker images, GitHub Actions, EC2 staging and production' },
    ],
    choices: [
      { tech: 'Flutter', why: 'One codebase for the patient app, with flutter_sound to record voice notes.' },
      {
        tech: 'React + Material UI',
        why: 'Data grids and charts for the doctor portal, with Redux Toolkit for state.',
      },
      {
        tech: 'Express + Prisma',
        why: 'One API for both apps, with typed queries over PostgreSQL and every request validated.',
      },
      {
        tech: 'LangChain tool calling',
        why: 'The model decides which tool a message needs, finding slots or booking one, and the server runs it against the database.',
      },
      { tech: 'Whisper', why: 'Turns a voice note into text, so voice and text go through the same chatbot.' },
      {
        tech: 'Docker + GitHub Actions',
        why: 'Each push builds and pushes the images. A runner on the server then pulls them and restarts the stack with Docker Compose.',
      },
    ],
    challenges: [
      {
        title: 'A reply that points at a list',
        text: '“Book the third one” only makes sense next to the slots the patient just saw. The server keeps each patient’s last list in a chat session, books the slot by its number, then clears the session.',
      },
      {
        title: 'Dates in plain words',
        text: 'Patients say “today”, not 2025-05-20. A small prompt gives the model today’s date and asks for the requested date in ISO 8601 and nothing else, and the slot search runs on that date.',
      },
      {
        title: 'One chatbot for text and voice',
        text: 'A voice note arrives as base64 audio. It is saved briefly, transcribed with Whisper and deleted, and the text is then handled exactly like a typed message.',
      },
    ],
    gallery: [
      {
        id: 'clinic-portal',
        layout: 'viewer',
        ratio: 1600 / 764,
        items: [
          {
            title: 'Doctor dashboard',
            caption: 'Patient and appointment counts, then patients by month, gender and age.',
            src: `${CLINIC}/dashboard.webp`,
            srcSet: `${CLINIC}/dashboard-sm.webp 800w, ${CLINIC}/dashboard.webp 1600w`,
            thumb: `${CLINIC}/dashboard-thumb.webp`,
            width: 1600,
            height: 764,
            alt: 'Doctor dashboard with four count cards and bar, pie and line charts of patients by month, gender and age',
          },
          {
            title: 'Patient page',
            caption:
              'Patient details, prescriptions, and vitals with an overall health score, next to the AI report generator.',
            src: `${CLINIC}/patient-report.webp`,
            srcSet: `${CLINIC}/patient-report-sm.webp 800w, ${CLINIC}/patient-report.webp 1600w`,
            thumb: `${CLINIC}/patient-report-thumb.webp`,
            width: 1600,
            height: 760,
            alt: 'Patient page with patient info, previous medicines, a 90.2% health gauge with vitals, and an AI report of treatments, risks and a summary',
          },
          {
            title: 'Generating a report',
            caption:
              'From the dashboard to a patient, where the AI writes the report: conditions, allergies, recent vitals, key risks and a summary.',
            src: `${CLINIC}/demo-report.webp`,
            thumb: `${CLINIC}/demo-report-thumb.webp`,
            width: 800,
            height: 377,
            alt: 'Patient page with a finished AI report listing key risks and a summary',
            demo: {
              src: `${CLINIC_DEMO}/doctorWebsite.gif`,
              width: 800,
              height: 432,
              top: 55,
              bottom: 0,
              length: '14 s',
              size: '1.6 MB',
            },
          },
          {
            title: 'Appointments',
            caption: 'Every booking with its patient, date, time and status.',
            src: `${CLINIC}/appointments.webp`,
            srcSet: `${CLINIC}/appointments-sm.webp 800w, ${CLINIC}/appointments.webp 1600w`,
            thumb: `${CLINIC}/appointments-thumb.webp`,
            width: 1600,
            height: 752,
            alt: 'Appointments table with patient, date, time and a pending or completed status for each booking',
          },
          {
            title: 'Responsive layout',
            caption: 'The dashboard in Chrome’s device mode, reflowing from desktop width down to a phone.',
            src: `${CLINIC}/demo-responsive.webp`,
            thumb: `${CLINIC}/demo-responsive-thumb.webp`,
            width: 800,
            height: 377,
            alt: 'Dashboard narrowed to phone width in Chrome device mode, with the cards stacked in one column',
            demo: {
              src: `${CLINIC_DEMO}/responsive.gif`,
              width: 800,
              height: 432,
              top: 55,
              bottom: 0,
              length: '19 s',
              size: '2.4 MB',
            },
          },
        ],
      },
      {
        id: 'clinic-app',
        layout: 'phones',
        after: 'overview',
        title: 'Patient app',
        text: 'The Flutter app on Android: find a doctor, book by text or voice, then manage appointments, medicines and the health profile.',
        items: [
          {
            title: 'Doctors',
            src: `${CLINIC}/p-home-sm.webp`,
            full: `${CLINIC}/p-home.webp`,
            width: 300,
            height: 667,
            alt: 'List of doctors with ratings, and Book and View buttons for each',
          },
          {
            title: 'Booking by text',
            src: `${CLINIC}/p-chat-sm.webp`,
            full: `${CLINIC}/p-chat.webp`,
            width: 300,
            height: 667,
            alt: 'Chat asking for today’s slots, a numbered list of times, then “book the third appointment” and the booked appointment details',
            demo: {
              src: `${CLINIC_DEMO}/textchatgif.gif`,
              width: 576,
              height: 1280,
              top: 0,
              bottom: 0,
              length: '18 s',
              size: '3.7 MB',
            },
          },
          {
            title: 'Booking by voice',
            src: `${CLINIC}/p-voice-demo-sm.webp`,
            full: `${CLINIC}/p-voice-demo.webp`,
            width: 300,
            height: 667,
            alt: 'Chat with two voice messages, the list of open slots and the booked appointment details',
            demo: {
              src: `${CLINIC_DEMO}/voiceChatbot.gif`,
              width: 800,
              height: 1778,
              top: 0,
              bottom: 0,
              length: '20 s',
              size: '3.9 MB',
            },
          },
          {
            title: 'Appointments',
            src: `${CLINIC}/p-appointments-sm.webp`,
            full: `${CLINIC}/p-appointments.webp`,
            width: 300,
            height: 667,
            alt: 'Upcoming appointments with each doctor, each with a Cancel button',
          },
          {
            title: 'Medicines',
            src: `${CLINIC}/p-medicine-sm.webp`,
            full: `${CLINIC}/p-medicine.webp`,
            width: 300,
            height: 667,
            alt: 'Prescribed medicines with quantity, frequency and duration, and an “I took it” button',
          },
          {
            title: 'Profile',
            src: `${CLINIC}/p-profile-sm.webp`,
            full: `${CLINIC}/p-profile.webp`,
            width: 300,
            height: 667,
            alt: 'Profile form with tabs for basic info, chronic diseases and allergies',
          },
        ],
      },
      {
        id: 'clinic-portal-phone',
        layout: 'phones',
        after: 'overview',
        title: 'Doctor portal on a phone',
        text: 'The same React portal in a phone browser, on the live server.',
        items: [
          {
            title: 'Patient page',
            src: `${CLINIC}/w-patient-sm.webp`,
            full: `${CLINIC}/w-patient.webp`,
            width: 300,
            height: 667,
            alt: 'Patient page on a phone: Add Medicine, patient info and previous medicines in one column',
          },
          {
            title: 'Dashboard',
            src: `${CLINIC}/w-dashboard-sm.webp`,
            full: `${CLINIC}/w-dashboard.webp`,
            width: 300,
            height: 667,
            alt: 'Dashboard on a phone with the welcome card and the count cards stacked',
          },
          {
            title: 'Charts',
            src: `${CLINIC}/w-graphs-sm.webp`,
            full: `${CLINIC}/w-graphs.webp`,
            width: 300,
            height: 667,
            alt: 'Gender and age charts on a phone, one below the other',
          },
        ],
      },
      {
        id: 'clinic-design',
        layout: 'diagrams',
        after: 'architecture',
        title: 'System design',
        text: 'Both apps call one Express API in Docker on an EC2 instance, with LangChain and OpenAI behind it and PostgreSQL on a Docker volume. The main branch deploys to production, the stage branch to staging.',
        items: [
          {
            title: 'System design',
            caption: 'Clients, the Dockerised backend on EC2, and the GitHub Actions deploys.',
            src: `${CLINIC}/system-design.webp`,
            full: `${CLINIC}/system-design-full.webp`,
            width: 1100,
            height: 606,
            fullWidth: 2400,
            fullHeight: 1323,
            alt: 'System diagram: React web and Flutter mobile clients call a Node.js backend with Express, JWT auth, LangChain and OpenAI in Docker on AWS EC2, with PostgreSQL and GitHub Actions deploying main to production and stage to staging',
          },
          {
            title: 'Database',
            caption:
              'Doctors, patients, appointments booked by text or voice, schedules, vitals, prescriptions, allergies, chronic diseases, ratings and AI reports.',
            src: `${CLINIC}/data-model.webp`,
            full: `${CLINIC}/data-model-full.webp`,
            width: 800,
            height: 720,
            fullWidth: 1045,
            fullHeight: 940,
            alt: 'Entity relationship diagram with doctors and patients at the centre, linked to appointments, schedules, rates, AI reports, vitals, prescriptions, allergies and chronic diseases',
          },
        ],
      },
      {
        id: 'clinic-ai',
        layout: 'shots',
        after: 'architecture',
        title: 'Inside the chatbot',
        text: 'The booking flow in code: LangChain tool calling, the slot tool, reading dates, the voice endpoint and the report prompt.',
        items: [
          {
            title: 'Tool calling',
            caption:
              'handleChatWithAI binds the get_available_slots and book_appointment tools to the model, then runs whichever one it calls.',
            src: `${CLINIC}/code-tools-sm.webp`,
            full: `${CLINIC}/code-tools.webp`,
            width: 1280,
            height: 665,
            fullWidth: 1912,
            fullHeight: 994,
            wide: true,
            alt: 'handleChatAi.js in VS Code: tools bound to the GPT model with bindTools, and the tool call dispatched by name',
          },
          {
            title: 'Slot tool',
            caption:
              'Reads the date from the message, builds the free slots from the doctor’s hours and returns them as a numbered list.',
            src: `${CLINIC}/code-slot-tool-sm.webp`,
            full: `${CLINIC}/code-slot-tool.webp`,
            width: 860,
            height: 447,
            fullWidth: 1915,
            fullHeight: 996,
            alt: 'tools.js: the get_available_slots LangChain tool with its description and schema',
          },
          {
            title: 'Reading dates',
            caption: 'Gives the model today’s date and asks for the requested date in ISO 8601, and nothing else.',
            src: `${CLINIC}/code-date-sm.webp`,
            full: `${CLINIC}/code-date.webp`,
            width: 860,
            height: 446,
            fullWidth: 1917,
            fullHeight: 994,
            alt: 'chatModelFunctions.js: extractDateFromText with a system prompt that returns only an ISO date',
          },
          {
            title: 'Voice endpoint',
            caption: 'Transcribes the base64 audio, then hands the text to the same chatbot as a typed message.',
            src: `${CLINIC}/code-voice-sm.webp`,
            full: `${CLINIC}/code-voice.webp`,
            width: 860,
            height: 447,
            fullWidth: 1920,
            fullHeight: 999,
            alt: 'chatbotController.js: textChatBot and voiceTranscribe, which calls transcribeAudio before chatWithBot',
          },
          {
            title: 'Report prompt',
            caption:
              'Builds the patient summary prompt from chronic diseases, allergies, recent vitals and medications.',
            src: `${CLINIC}/code-report-sm.webp`,
            full: `${CLINIC}/code-report.webp`,
            width: 860,
            height: 447,
            fullWidth: 1920,
            fullHeight: 997,
            alt: 'reportAiGenerator.js: generatePatientPrompt template with chronic diseases, allergies, recent treatments and medications',
          },
        ],
      },
      {
        id: 'clinic-testing',
        layout: 'shots',
        after: 'challenges',
        title: 'Testing and API',
        text: 'Jest and Supertest cover the API, and requests are validated before they reach a controller. The Postman shots are real responses from the server.',
        items: [
          {
            title: 'Test run',
            caption:
              '10 suites and 10 tests passing: feature tests for doctor and patient sign-in and the chatbot, and unit tests for vitals, registration, patients, KPIs, chart data, prescriptions and appointments.',
            src: `${CLINIC}/test-run-sm.webp`,
            full: `${CLINIC}/test-run.webp`,
            width: 1280,
            height: 665,
            fullWidth: 1920,
            fullHeight: 997,
            wide: true,
            alt: 'Terminal running npm test: 10 test suites passed, 10 tests passed in 12.35 seconds',
          },
          {
            title: 'Chatbot feature test',
            caption:
              'Posts a question to /api/v1/ai/lang/chat and checks the reply has a date, a message and a list of slots.',
            src: `${CLINIC}/test-chatbot-sm.webp`,
            full: `${CLINIC}/test-chatbot.webp`,
            width: 860,
            height: 462,
            fullWidth: 1894,
            fullHeight: 1017,
            alt: 'chatbot.test.js: a Supertest request to the chat endpoint with expectations on the response',
          },
          {
            title: 'Vitals unit test',
            caption: 'Creates a vital record from Faker data and checks that every field comes back.',
            src: `${CLINIC}/test-vitals-sm.webp`,
            full: `${CLINIC}/test-vitals.webp`,
            width: 860,
            height: 447,
            fullWidth: 1915,
            fullHeight: 996,
            alt: 'createVital.test.js: a Faker payload posted to /api/v1/doctor/createvital',
          },
          {
            title: 'Request validation',
            caption: 'The chat request schema: user, message, doctor id, and working hours in HH:MM.',
            src: `${CLINIC}/validation-sm.webp`,
            full: `${CLINIC}/validation.webp`,
            width: 860,
            height: 451,
            fullWidth: 1918,
            fullHeight: 1005,
            alt: 'textChatValidator.js: express-validator checkSchema rules for the chat request',
          },
          {
            title: 'Chat response',
            caption: 'The chatbot answering “what are the available slots today” with 18 half-hour slots, in 1.52 s.',
            src: `${CLINIC}/api-chat-sm.webp`,
            full: `${CLINIC}/api-chat.webp`,
            width: 860,
            height: 458,
            fullWidth: 1903,
            fullHeight: 1014,
            alt: 'Postman POST to the LangChain chat endpoint returning the available slots from 09:00 to 17:30',
          },
          {
            title: 'Chart data',
            caption: 'Patients per month, for the dashboard chart.',
            src: `${CLINIC}/api-graphs-sm.webp`,
            full: `${CLINIC}/api-graphs.webp`,
            width: 860,
            height: 459,
            fullWidth: 1915,
            fullHeight: 1023,
            alt: 'Postman GET /api/v1/doctor/graphsdata returning a patient count for each month',
          },
          {
            title: 'Prescriptions',
            caption: 'A patient’s prescriptions with medicine, duration, frequency and quantity.',
            src: `${CLINIC}/api-prescriptions-sm.webp`,
            full: `${CLINIC}/api-prescriptions.webp`,
            width: 860,
            height: 461,
            fullWidth: 1912,
            fullHeight: 1024,
            alt: 'Postman GET /api/v1/patient/getperscription returning prescriptions by date',
          },
        ],
      },
    ],
  },
  {
    id: 'secure',
    name: 'SecureSupport',
    kind: 'Banking support backend',
    date: 'Jan 2026',
    preview: 'secure',
    screenshot: null,
    repo: 'https://github.com/Hasan-Mawassi/SecureSupport',
    tagline: 'Banking support email analysis that strips personal data before any AI model sees it.',
    summary:
      'An Express and TypeScript API for a bank’s support team. It redacts card numbers, SSNs, emails and phone numbers from each customer email, then returns its intent, sentiment, urgency, a summary and a draft reply, moving to another provider if the first one fails.',
    problem:
      'Bank support teams need to triage customer emails quickly, but those emails carry card numbers, phone numbers and other personal data that must never reach an outside AI service. The analysis also has to keep working when an AI provider is down or returns something unusable.',
    built:
      'A backend service with a privacy firewall in front of the AI. Every email is redacted first. An orchestrator then sends it to the chosen provider, checks the JSON that comes back against a strict schema, and moves on to the next provider if anything fails. OpenAI (gpt-4o-mini) is the live provider and a local mock is always available, behind one interface, so adding Gemini or Claude means writing one class. The API is documented with Swagger.',
    features: [
      {
        title: 'Privacy firewall',
        text: 'Card numbers, SSNs, email addresses and phone numbers are replaced with redaction tokens before any AI call. Only the redacted text ever leaves the server.',
      },
      {
        title: 'Structured analysis',
        text: 'Each email comes back with an intent (account, card, loan, fraud or general), a sentiment, an urgency, a short summary and a suggested reply.',
      },
      {
        title: 'Provider per request',
        text: 'An x-ai-provider header picks the provider for a single request. Without it, the AI_PROVIDER setting decides.',
      },
      {
        title: 'Automatic fallback',
        text: 'If a provider throws, times out or returns invalid output, the next one is tried. If every provider fails, the client gets a generic error with no internal details.',
      },
      {
        title: 'Checked AI output',
        text: 'The model must return JSON that matches a Zod schema with fixed values. Anything else counts as a failure and moves to the next provider.',
      },
      {
        title: 'Swagger docs',
        text: 'Interactive API documentation at /docs, describing the provider header, the request and the response schema.',
      },
    ],
    stack: ['Node.js', 'Express.js', 'TypeScript', 'Zod', 'OpenAI', 'Jest', 'Swagger', 'Helmet'],
    architecture: [
      { name: 'Customer email', detail: 'POST /api/v1/email/analyze-email' },
      { name: 'Request check', detail: 'Zod: 5 to 20,000 characters' },
      { name: 'Privacy firewall', detail: 'Redacts cards, SSNs, emails and phone numbers' },
      { name: 'Orchestrator', detail: 'Requested provider, then the default, then the rest' },
      { name: 'AI provider', detail: 'OpenAI gpt-4o-mini at temperature 0, or the local mock' },
      { name: 'Output check', detail: 'Zod schema with fixed intents, sentiments and urgencies' },
      { name: 'Response', detail: 'The analysis as JSON, or a generic error' },
    ],
    choices: [
      {
        tech: 'Strategy pattern',
        why: 'Every provider implements one AIClient interface, so the orchestrator and controller never change when a provider is added or swapped.',
      },
      {
        tech: 'Provider registry',
        why: 'A provider is registered only when its API key is set, so a missing key never crashes the server.',
      },
      {
        tech: 'Chain of responsibility',
        why: 'The orchestrator walks the provider order and returns the first valid answer.',
      },
      {
        tech: 'Zod',
        why: 'Validates both the incoming request and the AI’s output, with TypeScript types inferred from the same schemas.',
      },
      {
        tech: 'Regex redaction',
        why: 'Deterministic and unit-tested. The patterns are deliberately broad, because over-redacting is safer than leaking.',
      },
      {
        tech: 'Express + Helmet',
        why: 'A small API with secure HTTP headers, CORS and request logging, plus Swagger for the teams calling it.',
      },
    ],
    challenges: [
      {
        title: 'Privacy before intelligence',
        text: 'Redaction runs in the service before the orchestrator is called, so no code path sends raw text to a model. Failures are logged with the provider’s name and error message, never the email.',
      },
      {
        title: 'Trusting the model’s output',
        text: 'A model can answer with prose, markdown or an intent that does not exist. The prompt asks for JSON only with fixed values, the temperature is 0, and the reply is parsed and checked against a Zod schema. Anything that fails counts as a provider failure.',
      },
      {
        title: 'No single point of failure',
        text: 'Providers are tried in order: the one requested, the configured default, then the rest. A local mock that follows keyword rules is always registered, so the API can still answer without any external service.',
      },
    ],
    gallery: [
      {
        id: 'secure-flow',
        layout: 'code',
        after: 'overview',
        steps: true,
        title: 'From email to analysis',
        text: 'The examples from the README: a customer email, the text the model actually receives, and the analysis that comes back.',
        items: [
          {
            title: 'Customer email',
            wrap: true,
            code: 'My card 4111 1111 1111 1111 was declined. Contact me at john.doe@gmail.com.',
          },
          {
            title: 'Sent to the model',
            wrap: true,
            code: 'My card [REDACTED_CREDIT_CARD] was declined. Contact me at [REDACTED_EMAIL].',
            caption: 'Only this redacted text is passed to an AI provider.',
          },
          {
            title: 'Analysis returned',
            wide: true,
            code: '{\n  "intent": "CARD_ISSUE",\n  "sentiment": "NEGATIVE",\n  "urgency": "HIGH",\n  "summary": "Customer reports a declined credit card.",\n  "suggestedReply": "Thank you for contacting us. We understand how concerning this can be..."\n}',
            caption: 'Five fields, checked against the schema before they are returned.',
          },
        ],
      },
      {
        id: 'secure-code',
        layout: 'code',
        after: 'architecture',
        title: 'Inside the firewall',
        text: 'Excerpts from the source, with comments removed: the redaction patterns, the fallback loop and the contract the AI’s answer must meet.',
        items: [
          {
            title: 'Redaction patterns',
            file: 'src/privacy/pii-patterns.ts',
            wide: true,
            code: 'export const PII_PATTERNS: PiiPattern[] = [\n  {\n    label: "EMAIL",\n    regex: /\\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\\.[A-Z]{2,}\\b/gi,\n    replacement: "[REDACTED_EMAIL]",\n  },\n  {\n    label: "CREDIT_CARD",\n    regex: /\\b(?:\\d[ -]*?){13,19}\\b/g,\n    replacement: "[REDACTED_CREDIT_CARD]",\n  },\n  {\n    label: "SSN",\n    regex: /\\b\\d{3}-\\d{2}-\\d{4}\\b/g,\n    replacement: "[REDACTED_SSN]",\n  },\n  {\n    label: "PHONE",\n    regex:\n      /\\b(?:\\+?\\d{1,3}[\\s.-]?)?(?:\\(?\\d{2,4}\\)?[\\s.-]?)?\\d{3,4}[\\s.-]?\\d{4}\\b/g,\n    replacement: "[REDACTED_PHONE]",\n  },\n];',
          },
          {
            title: 'Fallback chain',
            file: 'src/ai/ai-orchestrator.ts',
            wide: true,
            code: 'for (const providerName of providerOrder) {\n  const provider = this.providers.get(providerName);\n  if (!provider) continue;\n  try {\n    return await provider.analyzeEmail(sanitizedEmail);\n  } catch (err: any) {\n    const message =\n      err instanceof Error ? err.message : "Unknown provider error";\n    console.error(`[AIOrchestrator] Provider failed: ${providerName}`, message);\n    errors.push({ provider: providerName, message });\n  }\n}\nthrow new Error(\n  `All AI providers failed. Tried: ${errors.map((e) => e.provider).join(", ")}`\n);',
          },
          {
            title: 'Output contract',
            file: 'src/ai/ai-response.schema.ts',
            wide: true,
            code: 'export const EmailAnalysisSchema = z.object({\n  intent: z.enum(["ACCOUNT_ISSUE", "CARD_ISSUE", "LOAN", "FRAUD", "GENERAL"]),\n  sentiment: z.enum(["NEGATIVE", "NEUTRAL", "POSITIVE"]),\n  urgency: z.enum(["LOW", "MEDIUM", "HIGH"]),\n  summary: z.string().min(5, "Summary must be at least 5 characters"),\n  suggestedReply: z.string().min(10, "Suggested reply must be meaningful"),\n});',
          },
        ],
      },
      {
        id: 'secure-tests',
        layout: 'code',
        after: 'challenges',
        title: 'Tests',
        text: 'Seven Jest unit tests cover the redaction: each PII type, several cards in one email, running it twice, text with no PII, and empty or invalid input.',
        items: [
          {
            title: 'Mixed PII in one email',
            file: 'src/tests/pii-sanitizer.test.ts',
            wide: true,
            code: 'it("should redact multiple PII types in one text", () => {\n  const input =\n    "Email: jane.doe@bank.com, Phone: +1 555-123-4567, SSN: 123-45-6789";\n  const output = sanitizePII(input);\n  expect(output).toContain("[REDACTED_EMAIL]");\n  expect(output).toContain("[REDACTED_PHONE]");\n  expect(output).toContain("[REDACTED_SSN]");\n  expect(output).not.toContain("jane.doe@bank.com");\n  expect(output).not.toContain("555-123-4567");\n  expect(output).not.toContain("123-45-6789");\n});',
          },
        ],
      },
    ],
  },
  {
    id: 'shahabi',
    name: 'Al-Shahabi Al-Aamely',
    kind: 'Freelance website',
    screenshot: {
      src: `${SHAHABI}/home.webp`,
      srcSet: `${SHAHABI}/home-sm.webp 800w, ${SHAHABI}/home.webp 1600w`,
      width: 1600,
      height: 1000,
      alt: 'Home page of the Al-Shahabi Al-Aamely website, in Arabic, with the sheikh’s portrait and a short biography',
    },
    repo: null,
    client: true,
    demo: 'https://alshahabi-alaamely.com/',
    demoLabel: 'Visit the live site',
    tagline:
      'The official website of a religious scholar: his life story, library, lectures and answers to questions, all run from an admin panel.',
    summary:
      'An Arabic website for Sheikh Mahmoud al-Shahabi al-Aamely, built for his office: his life story, a library of his books to read or download, audio lectures by series, his answers to religious questions, and official statements. Staff manage every section from an admin panel.',
    problem:
      'His office needed one official home for his work: a life story, 120 written works, recorded lessons, years of answered questions and official statements, all in Arabic. People also needed a way to send him a question, and the office needed to publish everything without a developer.',
    built:
      'A React site in Arabic, laid out right to left, on an Express and TypeScript API over PostgreSQL. Visitors read his life story as a timeline, browse encyclopedias on a bookshelf and read each book in the browser or download the PDF, listen to lectures by series, look through answered questions by topic, read statements, and send a question of their own. Office staff sign in to an admin panel to manage every section and answer new questions. Audio, covers and images are served from Cloudflare R2. The site ships in Docker containers through a CI/CD pipeline to a DigitalOcean VPS, behind Cloudflare.',
    features: [
      {
        title: 'Life story',
        text: 'His biography as a timeline: born in Beirut in 1961, studies in Najaf and Qom, teaching in Lebanon, and the seminary he founded in 2017.',
      },
      {
        title: 'Library',
        text: 'Encyclopedias stand on a bookshelf. Each book shows its cover, category, language and page count, and opens in the browser or downloads as a PDF.',
      },
      {
        title: 'Lectures',
        text: 'Audio lessons filtered by series, each with its length and a player on the card, and its own page to download the recording.',
      },
      {
        title: 'Questions and answers',
        text: 'His answers to religious questions (istiftaat), filtered by topic such as fiqh and tafsir. Visitors send a new question with their name, email, phone and country.',
      },
      {
        title: 'Statements',
        text: 'Official statements with the Hijri and Gregorian dates and an optional image.',
      },
      {
        title: 'Admin panel',
        text: 'Staff add, edit and delete books, encyclopedias, lectures, statements and answers, upload covers, PDFs and audio, and answer new questions.',
      },
    ],
    // Front end from the live site and its public bundle; the backend and hosting as the user confirmed them.
    stack: [
      'React',
      'React Router',
      'Vite',
      'Tailwind CSS',
      'Framer Motion',
      'Axios',
      'Node.js',
      'Express.js',
      'TypeScript',
      'PostgreSQL',
      'Docker',
      'CI/CD',
      'DigitalOcean',
      'Cloudflare R2',
      'Cloudflare',
    ],
    architecture: [
      { name: 'Public site', detail: 'React and React Router, in Arabic, right to left' },
      { name: 'Admin panel', detail: 'Pages loaded only after staff sign in' },
      { name: 'API', detail: 'Express in TypeScript: REST under /api, one response shape, a rate limit' },
      { name: 'Sign-in', detail: 'An access token, renewed through a refresh request' },
      { name: 'Data', detail: 'PostgreSQL: books, encyclopedias, lectures, questions and statements' },
      { name: 'Files', detail: 'Audio, covers and images on Cloudflare R2; PDFs streamed by the API' },
      { name: 'Delivery', detail: 'Docker containers, a CI/CD pipeline, a DigitalOcean VPS behind Cloudflare' },
    ],
    choices: [
      {
        tech: 'Express + TypeScript',
        why: 'One typed API serves both the public site and the admin panel.',
      },
      {
        tech: 'PostgreSQL',
        why: 'The content is relational: books belong to encyclopedias, lectures to series, answers to topics.',
      },
      {
        tech: 'Docker + CI/CD',
        why: 'The site ships as Docker containers, which the pipeline deploys to the DigitalOcean VPS.',
      },
      {
        tech: 'Lazy-loaded pages',
        why: 'Each page’s code loads when it is opened, so visitors never download the admin panel.',
      },
      { tech: 'Cloudflare R2', why: 'Long recordings and covers are served from storage, not by the API server.' },
      {
        tech: 'Paged lists',
        why: 'Lists ask the API for one page at a time, with a Load more button, so long archives open quickly.',
      },
    ],
    challenges: [
      {
        title: 'Arabic first',
        text: 'The whole site reads right to left in Arabic typefaces, shows Hijri dates beside Gregorian ones, and has Arabic page titles and descriptions for search engines.',
      },
      {
        title: 'From question to answer',
        text: 'A question sent from the site is saved as pending. Staff find it in the admin panel, write the answer and publish it, and it joins the answered questions.',
      },
      {
        title: 'Heavy files, light pages',
        text: 'Books run to hundreds of pages and lessons to half an hour. Lists load a page at a time, audio streams from R2, and books open in the browser’s PDF reader.',
      },
    ],
    gallery: [
      {
        id: 'shahabi-site',
        layout: 'viewer',
        ratio: 1600 / 1000,
        items: [
          {
            title: 'Home',
            caption:
              'The home page opens on his portrait and a short biography, with his 120 works and his year of birth.',
            src: `${SHAHABI}/home.webp`,
            srcSet: `${SHAHABI}/home-sm.webp 800w, ${SHAHABI}/home.webp 1600w`,
            thumb: `${SHAHABI}/home-thumb.webp`,
            width: 1600,
            height: 1000,
            alt: 'Home page in Arabic with the sheikh’s portrait, a short biography, and two figures: 120 works and 1961, his year of birth',
          },
          {
            title: 'Life story',
            caption:
              'His biography as a timeline, from his birth in Beirut in 1961 to the seminary in Najaf in 1976 and on.',
            src: `${SHAHABI}/biography.webp`,
            srcSet: `${SHAHABI}/biography-sm.webp 800w, ${SHAHABI}/biography.webp 1600w`,
            thumb: `${SHAHABI}/biography-thumb.webp`,
            width: 1600,
            height: 1000,
            alt: 'Biography timeline with entries for 1961, his birth in Beirut, and 1976, the seminary in Najaf',
          },
          {
            title: 'Library',
            caption: 'Encyclopedias on a bookshelf. Each one opens to its own books.',
            src: `${SHAHABI}/library.webp`,
            srcSet: `${SHAHABI}/library-sm.webp 800w, ${SHAHABI}/library.webp 1600w`,
            thumb: `${SHAHABI}/library-thumb.webp`,
            width: 1600,
            height: 1000,
            alt: 'Library page drawn as wooden shelves on green, holding the covers of eight encyclopedias',
          },
          {
            title: 'A book',
            caption: 'Cover, author, category, language and page count, with Read the book and Download PDF.',
            src: `${SHAHABI}/book.webp`,
            srcSet: `${SHAHABI}/book-sm.webp 800w, ${SHAHABI}/book.webp 1600w`,
            thumb: `${SHAHABI}/book-thumb.webp`,
            width: 1600,
            height: 1000,
            alt: 'Book page for Manasik al-Hajj, the rites of Hajj, with its cover, 256 pages, Arabic, and buttons to read it or download the PDF',
          },
          {
            title: 'Questions and answers',
            caption: 'Answered questions filtered by topic. Each one opens on its own page.',
            src: `${SHAHABI}/fatwas.webp`,
            srcSet: `${SHAHABI}/fatwas-sm.webp 800w, ${SHAHABI}/fatwas.webp 1600w`,
            thumb: `${SHAHABI}/fatwas-thumb.webp`,
            width: 1600,
            height: 1000,
            alt: 'Istiftaat page with All, Fiqh and Tafsir filters above cards that each show a question and its answer',
          },
          {
            title: 'Lectures',
            caption: 'Lessons filtered by series, each with its length and a player on the card.',
            src: `${SHAHABI}/lectures.webp`,
            srcSet: `${SHAHABI}/lectures-sm.webp 800w, ${SHAHABI}/lectures.webp 1600w`,
            thumb: `${SHAHABI}/lectures-thumb.webp`,
            width: 1600,
            height: 1000,
            alt: 'Lectures page with three series filters and two lecture cards, each with an audio player',
          },
          {
            title: 'Statements',
            caption: 'Official statements with Hijri and Gregorian dates and an optional image.',
            src: `${SHAHABI}/statements.webp`,
            srcSet: `${SHAHABI}/statements-sm.webp 800w, ${SHAHABI}/statements.webp 1600w`,
            thumb: `${SHAHABI}/statements-thumb.webp`,
            width: 1600,
            height: 1000,
            alt: 'Statements page with three cards, each with an image, a title, two dates and the start of the text',
          },
          {
            title: 'Ask a question',
            caption: 'The office’s rules come first, then the form: name, email, phone, country and the question.',
            src: `${SHAHABI}/ask.webp`,
            srcSet: `${SHAHABI}/ask-sm.webp 800w, ${SHAHABI}/ask.webp 1600w`,
            thumb: `${SHAHABI}/ask-thumb.webp`,
            width: 1600,
            height: 1000,
            alt: 'Send a question page with four numbered rules above a form for name, email, phone, country and the question',
          },
        ],
      },
      {
        id: 'shahabi-phone',
        layout: 'phones',
        after: 'overview',
        title: 'On a phone',
        text: 'Every page reflows to one column on a phone, from the shelves to the audio players.',
        items: [
          {
            title: 'Home',
            src: `${SHAHABI}/m-home-sm.webp`,
            full: `${SHAHABI}/m-home.webp`,
            width: 300,
            height: 649,
            alt: 'Home page on a phone with the sheikh’s portrait under the heading About His Eminence',
          },
          {
            title: 'Library',
            src: `${SHAHABI}/m-library-sm.webp`,
            full: `${SHAHABI}/m-library.webp`,
            width: 300,
            height: 649,
            alt: 'Library on a phone with one encyclopedia on each shelf',
          },
          {
            title: 'A book',
            src: `${SHAHABI}/m-book-sm.webp`,
            full: `${SHAHABI}/m-book.webp`,
            width: 300,
            height: 649,
            alt: 'Book page on a phone with the cover of Manasik al-Hajj, its title and author',
          },
          {
            title: 'Lectures',
            src: `${SHAHABI}/m-lectures-sm.webp`,
            full: `${SHAHABI}/m-lectures.webp`,
            width: 300,
            height: 649,
            alt: 'Lectures on a phone with series filters and two lecture cards with audio players',
          },
          {
            title: 'Questions and answers',
            src: `${SHAHABI}/m-fatwas-sm.webp`,
            full: `${SHAHABI}/m-fatwas.webp`,
            width: 300,
            height: 649,
            alt: 'Question-and-answer cards on a phone below the All, Fiqh and Tafsir filters',
          },
          {
            title: 'Ask a question',
            src: `${SHAHABI}/m-ask-sm.webp`,
            full: `${SHAHABI}/m-ask.webp`,
            width: 300,
            height: 649,
            alt: 'The office’s four rules for questions on a phone, above the start of the form',
          },
        ],
      },
    ],
  },
  {
    id: 'egov',
    // The word joiner (\u2060) keeps “E-Governance” from breaking at its hyphen.
    name: 'Aitaroun E-\u2060Governance',
    kind: 'Municipal e-governance',
    date: 'Aug 2024 – Apr 2025',
    preview: 'egov',
    // Screenshots and the Electron / ~20 tables / 24+ transactions facts from the user (2026-12-28).
    // Citizens' and mukhtars' names on the Requests screen are blurred: they may be real records.
    screenshot: {
      src: `${EGOV}/requests.webp`,
      srcSet: `${EGOV}/requests-sm.webp 800w, ${EGOV}/requests.webp 1600w`,
      width: 1600,
      height: 812,
      fit: 'contain',
      background: '#4a6fa5',
      alt: 'Aitaroun municipality app: the pending requests table with document types, dates and an Assign button on each row',
    },
    repo: null,
    demo: 'https://www.linkedin.com/posts/hasan-mawassi_civictech-softwaredevelopment-lebanon-ugcPost-7440412274046963712-ONRp/',
    demoLabel: 'Watch the video on LinkedIn',
    tagline:
      'Desktop app for a municipality serving 12,000+ citizens: find a person, choose one of 24+ transactions, and print the official document already filled in.',
    problem:
      'Citizen transactions at the municipality depended on manual paperwork. Each official document was filled in by hand from the citizen’s details, so every request took staff time to process.',
    built:
      'An Electron desktop app that runs on the municipality’s laptop with its own PostgreSQL database of about 20 tables. Staff register citizens and link their families. To serve a request they search for the person by name or registry number and choose one of more than 24 transactions, and the official document comes out as a PDF, filled in and ready to print. Requests move from pending to sent, completed and delivered, each assigned to an employee, and every employee sees only the sections their permissions allow.',
    features: [
      {
        title: 'Search, choose, print',
        text: 'Find a person by name or registry number and choose a transaction. The official form opens with their details, the governorate, district and village filled in, ready to print as a PDF.',
      },
      {
        title: 'More than 24 transactions',
        text: 'Official documents such as a residence certificate, a dependant’s certificate, a good conduct certificate and a parent’s permission for a child to travel.',
      },
      {
        title: 'Citizen register',
        text: 'Each citizen’s personal details, registry and ID numbers and photo, with a spouse and children linked to the record.',
      },
      {
        title: 'Request tracking',
        text: 'Requests sit in pending, sent, completed and delivered tabs, and each one can be assigned to an employee.',
      },
      {
        title: 'Staff permissions',
        text: 'Each employee has a role, and every section of the app is set to show or hide for them, down to individual fields.',
      },
      {
        title: 'On the office laptop',
        text: 'The app, its API and its PostgreSQL database are installed together on the municipality’s laptop.',
      },
    ],
    stack: ['Electron', 'React', 'Express.js', 'PostgreSQL','javascript' ,'JWT', 'pdf-lib', 'Role-based access control'],
    results: [
      { value: '12,000+', label: 'citizens served' },
      { value: '90%', label: 'less transaction processing time' },
      { value: '80%', label: 'less manual paperwork' },
    ],
    architecture: [
      { name: 'Desktop app', detail: 'Electron, installed on the municipality’s laptop' },
      { name: 'Interface', detail: 'React, in Arabic, right to left' },
      { name: 'API', detail: 'Express, with JSON Web Token sign-in' },
      { name: 'Access control', detail: 'Roles with page-level and field-level permissions' },
      {
        name: 'Data',
        detail: 'PostgreSQL, about 20 tables: citizens and families, addresses, staff, mukhtars, witnesses, requests',
      },
      { name: 'Official documents', detail: '24+ transaction forms filled in and printed as PDFs with pdf-lib' },
    ],
    choices: [
      {
        tech: 'Electron',
        why: 'The office gets a desktop app on its own laptop, with the database installed next to it.',
      },
      {
        tech: 'Express + PostgreSQL',
        why: 'A relational register: about 20 tables keep citizens, families, addresses and requests linked.',
      },
      { tech: 'JSON Web Tokens', why: 'One sign-in method shared by every module of the app.' },
      {
        tech: 'Page- and field-level permissions',
        why: 'Each role sees and edits only the pages and fields it is allowed to.',
      },
      {
        tech: 'pdf-lib',
        why: 'Each transaction has its own official form, filled in from the records instead of typed by hand.',
      },
    ],
    challenges: [
      {
        title: 'Permissions finer than a role',
        text: 'Access is set per page and per field, so the same screen shows each member of staff only what their role allows.',
      },
      {
        title: 'Families in the register',
        text: 'A citizen can have several addresses, and a spouse and children are linked to their record, so the register reflects whole families.',
      },
      {
        title: 'Paperwork that fills itself',
        text: 'More than 24 official forms, each with its own layout, are filled in from the citizen’s record with pdf-lib and come out ready to print, removing 80% of the manual paperwork.',
      },
    ],
    gallery: [
      {
        id: 'egov-app',
        layout: 'viewer',
        ratio: 1600 / 812,
        items: [
          {
            title: 'New request',
            caption:
              'Search for a person by name or registry number and choose a transaction. The official form opens with the governorate, district and village already filled in.',
            src: `${EGOV}/new-request.webp`,
            srcSet: `${EGOV}/new-request-sm.webp 800w, ${EGOV}/new-request.webp 1600w`,
            thumb: `${EGOV}/new-request-thumb.webp`,
            width: 1600,
            height: 812,
            alt: 'New request screen in Arabic: a search by name or registry number, a transaction picker, and an official Lebanese Republic form with Nabatieh, Bint Jbeil and Aitaroun filled in',
          },
          {
            title: 'Requests',
            caption:
              'Requests waiting for action, with tabs for sent, completed and delivered. Each row shows the document, the date and a field to assign it to an employee. Names are blurred.',
            src: `${EGOV}/requests.webp`,
            srcSet: `${EGOV}/requests-sm.webp 800w, ${EGOV}/requests.webp 1600w`,
            thumb: `${EGOV}/requests-thumb.webp`,
            width: 1600,
            height: 812,
            alt: 'Pending requests table in Arabic with document types such as a residence certificate and a travel permission, creation dates and an Assign button on each row, beside a sidebar of the app’s sections',
          },
          {
            title: 'Add a person',
            caption: 'A citizen’s details, with tabs to link a spouse and add children.',
            src: `${EGOV}/add-person.webp`,
            srcSet: `${EGOV}/add-person-sm.webp 800w, ${EGOV}/add-person.webp 1600w`,
            thumb: `${EGOV}/add-person-thumb.webp`,
            width: 1600,
            height: 812,
            alt: 'Add person form in Arabic with name, parents’ names, registry number, date and place of birth, ID number, gender, marital status, blood type and nationality, and tabs for spouse and children',
          },
          {
            title: 'Citizen record',
            caption:
              'A citizen’s record with photo and personal details, found by name or registry number, with Edit and Delete.',
            src: `${EGOV}/citizen-record.webp`,
            srcSet: `${EGOV}/citizen-record-sm.webp 800w, ${EGOV}/citizen-record.webp 1600w`,
            thumb: `${EGOV}/citizen-record-thumb.webp`,
            width: 1600,
            height: 812,
            alt: 'Citizen record screen in Arabic with a search box, Edit and Delete buttons, a photo placeholder and personal details',
          },
          {
            title: 'Add an employee',
            caption: 'Name, ID, password and role, then each section of the app set to show or hide for this employee.',
            src: `${EGOV}/employee.webp`,
            srcSet: `${EGOV}/employee-sm.webp 800w, ${EGOV}/employee.webp 1600w`,
            thumb: `${EGOV}/employee-thumb.webp`,
            width: 1600,
            height: 812,
            alt: 'Add employee form in Arabic with name, ID, password and role, above a permissions list where each section is set to show or hide',
          },
          {
            title: 'Sign-in',
            caption: 'Staff sign in with their ID and password.',
            src: `${EGOV}/sign-in.webp`,
            srcSet: `${EGOV}/sign-in-sm.webp 800w, ${EGOV}/sign-in.webp 1600w`,
            thumb: `${EGOV}/sign-in-thumb.webp`,
            width: 1600,
            height: 812,
            alt: 'Municipality sign-in screen in Arabic with ID and password fields',
          },
        ],
      },
    ],
  },
]

export const processIntro = {
  title: 'From Concept to Deployment',
  intro: 'A structured engineering approach focused on reliable, maintainable, and scalable software.',
}

export const process = [
  {
    icon: 'search',
    title: 'Plan & Discover',
    short: 'Requirements and problem analysis',
    text: 'I start with the people and the problem: who uses the system, what they need, and which data and permissions are involved.',
  },
  {
    icon: 'design',
    title: 'Design & Architect',
    short: 'System architecture and database modeling',
    text: 'I design the data model, the access rules and the API contract before building features on top of them.',
  },
  {
    icon: 'code',
    title: 'Develop',
    short: 'Frontend, backend, integrations',
    text: 'React and Next.js interfaces, Node.js, NestJS or Laravel APIs, and integrations such as FHIR and AI providers, built in small working slices.',
  },
  {
    icon: 'shield',
    title: 'Test & Secure',
    short: 'Validation, tests, security, debugging',
    text: 'Jest tests, API checks with Postman and Swagger, input validation, JWT access control, and PII redaction where data is sensitive.',
  },
  {
    icon: 'cloud',
    title: 'Deploy',
    short: 'Docker, cloud deployment, CI/CD',
    text: 'Docker containers shipped through GitHub Actions pipelines to AWS or Azure.',
  },
]
