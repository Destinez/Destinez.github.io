import { experience, projects } from "./content";

// Dates and professional achievements come from content.ts (CV/profile).
// Public code is separate: a repository is not a finished commercial product.
const roleDetails: Record<string, { summary: string[]; tools: string[] }> = {
  freelance: {
    summary: [
      "Built APEL’s API and admin dashboard to manage users and transactions. Designed the data model and deployed both.",
      "Built forms software for the Edo State Ministry of Health so facilities could collect information through multi-step forms.",
    ],
    tools: ["Backend & APIs", "Admin systems", "End-to-end delivery"],
  },
  africanstreams: {
    summary: [
      "Built the streaming backend from scratch, including sign-in, content delivery, billing, and a GraphQL API.",
      "Worked on the React frontend and Node/Express backend. Set up media transcoding and CDN delivery to improve playback on slower connections.",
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
      "Built METPRO, the staff appraisal system used across all four NPA ports instead of paper reviews.",
      "Added custom KPI formulas and automatic scoring. Reviews move from the employee to their manager, then to final approval.",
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
    title: "Frontend",
    items: "React · Next.js · TypeScript · Tailwind CSS",
  },
  {
    title: "Backend",
    items: "Node.js · Nest.js · Express · Laravel · GraphQL",
  },
  {
    title: "Databases",
    items: "PostgreSQL · MySQL · MongoDB · Drizzle ORM",
  },
  {
    title: "Deployment & testing",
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
      "A bill-splitting app that keeps amounts encrypted. I built the React frontend, API, and smart contracts, with wallet sign-in and repayments on Sepolia.",
    caveat: "Runs on the Sepolia test network. No live demo.",
    tools: ["React", "Hono", "PostgreSQL", "FHEVM"],
  },
  {
    id: "fpl-briefing",
    art: "fpl",
    name: "FPL Deadline Brief",
    category: "API / APPLIED AI",
    summary:
      "An API that takes a Fantasy Premier League team and suggests transfers and captains. Rules choose the picks; Claude writes them up, with a fallback if it’s unavailable.",
    caveat: "API project. No hosted demo.",
    tools: ["TypeScript", "Express", "Claude", "Docker"],
  },
  {
    id: "orbitals",
    art: "resonance",
    name: "Resonance",
    category: "CREATIVE ENGINEERING",
    summary:
      "A generative-art project with a React site, a registration API, and an artwork generator that reproduces the same image from the same inputs.",
    caveat: "Still an exploration. The trailer is unfinished.",
    tools: ["React", "WebGL", "Node.js", "PostgreSQL"],
  },
];

export const publicWork = selectedWork.map((work) => ({
  ...work,
  repoUrl: projects.find((project) => project.id === work.id)!.repoUrl,
}));
