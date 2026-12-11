import { experience, projects } from "./content";

// Dates and professional achievements come from content.ts (CV/profile).
// Public code is separate: a repository is not a finished commercial product.
const roleDetails: Record<string, { summary: string[]; tools: string[] }> = {
  freelance: {
    summary: [
      "Built and deployed APEL’s fintech backend and admin dashboard, from APIs and data models to user and transaction management.",
      "Developed digital forms and multi-step data collection for the Edo State Ministry of Health. Own delivery from requirements to deployment across client projects.",
    ],
    tools: ["Backend & APIs", "Admin systems", "End-to-end delivery"],
  },
  africanstreams: {
    summary: [
      "Built the movie streaming engine from scratch: authentication, content delivery, and billing microservices behind a GraphQL API.",
      "Delivered React interfaces alongside the Node/Express backend. Set up CDN and transcoding pipelines and improved playback on slower connections.",
    ],
    tools: ["React", "Node.js", "GraphQL", "CDN & transcoding"],
  },
  "digital-switch": {
    summary: [
      "Led frontend development of SwitchHRM: employee records, leave, payroll, and performance reviews, with Playwright coverage of core workflows.",
      "Also built the Cisco NetAcad student platform UI and an ID-card rendering module, maintaining stability across live products.",
    ],
    tools: ["React", "Laravel", "Playwright"],
  },
  npa: {
    summary: [
      "Delivered METPRO, a staff appraisal system deployed across all four NPA ports, replacing manual paper-based reviews.",
      "Built configurable KPI formulas, automatic scoring, and self-assessment → manager review → final approval, with consistent validation across port instances.",
    ],
    tools: ["Node.js", "Express", "React", "Relational data"],
  },
  unites: {
    summary: [
      "Built the company website and event landing pages with Paystack, Flutterwave, and Skrill integrations. Worked with the designer to deliver responsive layouts.",
    ],
    tools: ["Laravel", "JavaScript", "Payment integrations"],
  },
  unicus: {
    summary: [
      "Built client-facing interfaces and led a small team on a health symptom checker showcased at PTI. Developed real-time facial recognition with Python, OpenCV, and TensorFlow.",
    ],
    tools: ["Frontend development", "Python", "OpenCV"],
  },
};

export const career = experience.map((role) => ({
  ...role,
  ...(roleDetails[role.id] ?? { summary: [...role.highlights], tools: [] }),
}));

export const capabilities = [
  {
    title: "Interfaces that make sense",
    items: "React · Next.js · TypeScript · Tailwind CSS",
  },
  {
    title: "Systems that do the work",
    items: "Node.js · Nest.js · Express · Laravel · GraphQL",
  },
  {
    title: "Data with a solid foundation",
    items: "PostgreSQL · MySQL · MongoDB · Drizzle ORM",
  },
  {
    title: "From local to live",
    items: "Docker · AWS · GitHub Actions · Linux · Playwright",
  },
];

const selectedWork = [
  {
    id: "veil",
    art: "veil",
    name: "Veil",
    category: "PRIVACY / WEB3",
    summary:
      "Split expenses without exposing the balances. A full-stack exploration of encrypted on-chain amounts, wallet authentication, and confidential repayments.",
    caveat: "Sepolia testnet project · no public live demo",
    tools: ["React", "Hono", "PostgreSQL", "FHEVM"],
  },
  {
    id: "fpl-briefing",
    art: "fpl",
    name: "FPL Deadline Brief",
    category: "API / APPLIED AI",
    summary:
      "Fantasy football advice grounded in data. Deterministic transfer and captain-selection engines, with Claude turning the results into a readable briefing.",
    caveat: "API project · no hosted demo linked",
    tools: ["TypeScript", "Express", "Claude", "Docker"],
  },
  {
    id: "orbitals",
    art: "resonance",
    name: "Resonance",
    category: "CREATIVE ENGINEERING",
    summary:
      "Generative art meets full-stack engineering. A React campaign site, a Node/Postgres registration API, and a deterministic artwork generator in one monorepo.",
    caveat: "Exploration · trailer is still in progress",
    tools: ["React", "WebGL", "Node.js", "PostgreSQL"],
  },
];

export const publicWork = selectedWork.map((work) => ({
  ...work,
  repoUrl: projects.find((project) => project.id === work.id)!.repoUrl,
}));
