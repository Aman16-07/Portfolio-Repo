export const profile = {
  firstName: 'Aman',
  lastName: 'Kumar',
  role: 'Software Engineer',
  location: 'Bangalore, India',
  email: 'amansharma1219p@gmail.com',
  github: 'https://github.com/Aman16-07',
  linkedin: 'https://www.linkedin.com/in/amankumar1607/',
  instagram: 'https://www.instagram.com/alpha_musafir/',
  jersey: '15',
  summary:
    'Backend-focused software engineer building thoughtful AI systems and reliable products for real-world teams.',
  bio: [
    { label: 'Position', value: 'Backend · AI' },
    { label: 'Based', value: 'Bangalore' },
    { label: 'Debut', value: '2025' },
    { label: 'Class', value: '2027' },
  ],
}

/** Page sections, in scroll order. `quarter` drives the scoreboard and progress ticks. */
export const sections = [
  { id: 'home', label: 'Tip-off', quarter: 'TIP' },
  { id: 'skills', label: 'Skills', quarter: 'Q1' },
  { id: 'experience', label: 'Experience', quarter: 'Q2' },
  { id: 'projects', label: 'Projects', quarter: 'Q3' },
  { id: 'education', label: 'Education', quarter: 'Q4' },
  { id: 'contact', label: 'Contact', quarter: 'FINAL' },
] as const

export type SectionId = (typeof sections)[number]['id']

export const lineup = [
  {
    pos: 'PG',
    title: 'Point guard',
    group: 'Languages',
    role: 'Runs the offense. The languages I think and ship in.',
    skills: ['Python', 'Java', 'TypeScript', 'JavaScript', 'Go', 'SQL'],
    at: { x: 250, y: 352 },
  },
  {
    pos: 'SG',
    title: 'Shooting guard',
    group: 'Backend & APIs',
    role: 'Scores every night. Services and APIs that do their job quietly.',
    skills: ['FastAPI', 'Fastify', 'Node.js', 'REST', 'WebSockets', 'LangGraph'],
    at: { x: 432, y: 262 },
  },
  {
    pos: 'SF',
    title: 'Small forward',
    group: 'AI systems',
    role: 'Plays every role. Orchestrating models, retrieval and agents.',
    skills: ['LLM orchestration', 'RAG', 'Vector embeddings', 'Multi-agent systems'],
    at: { x: 68, y: 262 },
  },
  {
    pos: 'PF',
    title: 'Power forward',
    group: 'Data',
    role: 'Does the heavy lifting. Modeling, storage and caching.',
    skills: ['PostgreSQL', 'Redis', 'SQLAlchemy', 'Prisma', 'MongoDB', 'Supabase'],
    at: { x: 360, y: 124 },
  },
  {
    pos: 'C',
    title: 'Center',
    group: 'Cloud & delivery',
    role: 'Anchors the team. Infrastructure, pipelines and shipping.',
    skills: ['AWS', 'GCP', 'Azure', 'Docker', 'GitHub Actions', 'CI/CD', 'Cloudflare'],
    at: { x: 140, y: 100 },
  },
] as const

export const bench = {
  title: 'Sixth man',
  group: 'Creative tools',
  skills: ['Figma', 'Premiere Pro', 'Filmora'],
}

export const experience = [
  {
    team: 'Aexiz Solutions',
    short: 'AX',
    role: 'Software Development Engineer',
    dates: 'Jul 2025 — Present',
    place: 'Bangalore',
    tag: 'Applied AI',
    current: true,
    accent: '#f26a1b',
    summary: 'Engineering and delivery of client-facing applied-AI products.',
    report: [
      'Contribute across backend engineering, integration and delivery with clients.',
      'ZTA-AI: a zero-trust enterprise assistant where the model never touches the data directly.',
      '24LLM: turns a one-sentence description into an editable, tool-wired workflow graph.',
    ],
    stack: ['Python', 'FastAPI', 'LLMs', 'RBAC/ABAC'],
  },
  {
    team: 'Shriem Labs',
    short: 'SL',
    role: 'Backend Engineer',
    dates: 'Apr 2025 — Present',
    place: 'Bangalore',
    tag: 'Retail AI',
    current: true,
    accent: '#f5b83d',
    summary: 'Backend for Planogram Software, a multi-tenant planogram platform for apparel retail.',
    report: [
      'Build backend systems for an AI-powered, multi-tenant planogram automation platform.',
      'Work alongside and support a senior developer on the core services.',
      'Own changes across the FastAPI, PostgreSQL, SQLAlchemy and Alembic stack.',
    ],
    stack: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic'],
  },
  {
    team: 'Independent',
    short: 'FR',
    role: 'Freelance Video Editor',
    dates: 'Freelance',
    place: 'Remote',
    tag: 'Creative',
    current: false,
    accent: '#f3ecdf',
    summary: 'Client video projects delivered end-to-end.',
    report: [
      'Delivered client video projects from scoping and edits to revisions.',
      'Managed timelines, feedback rounds and delivery independently.',
      'Edited in Adobe Premiere Pro and Wondershare Filmora.',
    ],
    stack: ['Premiere Pro', 'Filmora'],
  },
] as const

export const careerStats = [
  { label: 'Teams', value: 2 },
  { label: 'Products', value: 4 },
  { label: 'Roles', value: 3 },
  { label: 'Since', value: 2025, start: 2000 },
] as const

export const projects = [
  {
    name: 'ZTA-AI',
    type: 'Enterprise AI · Aexiz Solutions',
    description:
      'A policy-driven way for teams to ask questions of company data in natural language. The language model is sandboxed and never touches the underlying data directly.',
    details: ['Claim-based data modeling', 'RBAC & ABAC access controls', 'Validated, trustworthy outputs'],
    color: '#f26a1b',
  },
  {
    name: '24LLM',
    type: 'Workflow automation · Pre-launch',
    description:
      'Turns a plain-language description into an editable workflow graph, with connected tools, model choice at each step, and human approval where it matters.',
    details: ['Prompt-to-workflow generation', 'Per-node model selection', 'Human approval steps'],
    color: '#f5b83d',
  },
  {
    name: 'Marathon Ticketing',
    type: 'Full-stack product · Indian Army',
    description:
      'A ticketing platform built for a live public event, with secure payment integration and the tools organizers needed to run the day smoothly.',
    details: ['Secure payment flow', 'Automatic ticket generation', 'Operations dashboard'],
    color: '#e0563a',
  },
  {
    name: 'Aletheia',
    type: 'AI fact-checking · Independent project',
    description:
      'An AI-powered fact-checking system designed to evaluate claims and make verification results easier to review.',
    details: ['AI-assisted claim review', 'Claim verification', 'Fact-checking workflow'],
    color: '#f3ecdf',
  },
  {
    name: 'Multimodal RAG',
    type: 'Retrieval systems · Open source',
    description:
      'Two retrieval pipelines in one app: search a car-image dataset with plain-language queries, and ask questions of your own PDF, DOCX or text files with answers grounded in the retrieved passages.',
    details: ['OpenCLIP + FAISS image search', 'Document Q&A with Flan-T5', 'OpenTelemetry latency metrics'],
    color: '#ff9a4d',
    href: 'https://github.com/Aman16-07/RAG',
  },
] as const

export const education = [
  {
    level: 'College',
    school: 'VijayBhoomi University',
    detail: 'B.Tech, Artificial Intelligence',
    when: 'Class of 2027',
  },
  {
    level: 'High school',
    school: 'Army Public School',
    detail: 'Sagar, Madhya Pradesh',
    when: 'Where it started',
  },
] as const
