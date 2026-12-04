export type ProjectCategory = "All" | "Full-Stack" | "Frontend" | "AI & Tools";

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  category: Exclude<ProjectCategory, "All">;
  tags: string[];
  liveUrl: string;
  repoUrl: string;
  highlight?: string;
  accentGradient: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  achievements: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const portfolioData = {
  name: "Zainab",
  initials: "Z",
  role: "Full-Stack Software Engineer",
  availability: "Open to new opportunities",
  location: "Remote · Worldwide",
  headline: "Crafting fast, thoughtful web products with modern Next.js.",
  subheadline:
    "I'm Zainab, a software engineer specializing in Next.js, TypeScript, and clean design systems—turning complex ideas into responsive, accessible, production-ready web experiences.",
  email: "zainab@example.com",
  resumeUrl: "#contact",
  socials: [
    { label: "GitHub", href: "https://github.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "X / Twitter", href: "https://x.com" },
  ],
  stats: [
    { value: "4+", label: "Years Experience" },
    { value: "25+", label: "Shipped Projects" },
    { value: "99.9%", label: "Uptime Focus" },
  ],
  about: {
    paragraphs: [
      "I'm Zainab, a full-stack engineer focused on modern web architecture, intuitive interfaces, and reliable developer experience. Over the past four years, I've built products ranging from interactive SaaS dashboards to high-converting storefronts.",
      "My work sits at the intersection of engineering rigor and visual craft—prioritizing Core Web Vitals, accessible component APIs, type-safe backends, and crisp micro-interactions.",
    ],
  },
  skills: [
    {
      category: "Frontend & UI",
      items: [
        "Next.js (App Router)",
        "React 19",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
        "Accessibility (WCAG)",
      ],
    },
    {
      category: "Backend & Data",
      items: [
        "Node.js",
        "PostgreSQL",
        "Prisma / Drizzle",
        "REST & GraphQL",
        "Redis",
        "Server Actions",
      ],
    },
    {
      category: "Cloud & DevOps",
      items: [
        "Vercel",
        "Docker",
        "AWS (S3, Lambda)",
        "GitHub Actions",
        "Playwright",
        "Observability",
      ],
    },
  ] satisfies SkillGroup[],
  projects: [
    {
      id: "pulseboard",
      title: "PulseBoard Analytics",
      description:
        "Real-time SaaS telemetry and product analytics platform with sub-second query filtering, customizable dashboards, and role-based workspace sharing.",
      category: "Full-Stack",
      tags: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
      highlight: "Featured",
      accentGradient: "from-indigo-500/20 via-violet-500/10 to-cyan-500/20",
    },
    {
      id: "synthdocs",
      title: "SynthDocs AI",
      description:
        "Semantic documentation assistant that indexes technical repositories and provides citation-backed answers with streaming markdown responses.",
      category: "AI & Tools",
      tags: ["Next.js", "AI SDK", "pgvector", "Edge Runtime"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
      highlight: "Open Source",
      accentGradient: "from-cyan-500/20 via-sky-500/10 to-emerald-500/20",
    },
    {
      id: "forma-ui",
      title: "Forma Design System",
      description:
        "Accessible, themeable React component library with 40+ keyboard-navigable primitives, automated visual regression tests, and Figma token sync.",
      category: "Frontend",
      tags: ["React", "TypeScript", "Radix", "Storybook"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
      accentGradient: "from-fuchsia-500/20 via-purple-500/10 to-indigo-500/20",
    },
    {
      id: "relay-pay",
      title: "Relay Checkout",
      description:
        "Multi-currency subscription billing portal with webhook verification, usage-based metering, and self-serve invoice management.",
      category: "Full-Stack",
      tags: ["Next.js", "Stripe", "Drizzle ORM", "Docker"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
      accentGradient: "from-amber-500/20 via-orange-500/10 to-rose-500/20",
    },
  ] satisfies ProjectItem[],
  experience: [
    {
      role: "Senior Full-Stack Engineer",
      company: "Northstar Cloud",
      period: "2024 — Present",
      location: "San Francisco, CA",
      summary:
        "Leading architecture for the customer dashboard and real-time deployment pipeline UI.",
      achievements: [
        "Migrated core web app to Next.js App Router, reducing initial bundle size by 38%.",
        "Designed an accessible shared component kit adopted across 4 product squads.",
        "Built streaming build-log viewers handling 10k+ concurrent WebSocket events.",
      ],
    },
    {
      role: "Software Engineer",
      company: "Latticework Studio",
      period: "2022 — 2024",
      location: "Remote",
      summary:
        "Delivered high-traffic client web applications, e-commerce storefronts, and API integrations.",
      achievements: [
        "Shipped 8 production Next.js applications with 95+ Lighthouse performance scores.",
        "Implemented automated Playwright E2E suites cutting release regressions by 60%.",
      ],
    },
    {
      role: "Frontend Developer",
      company: "PixelForge Labs",
      period: "2020 — 2022",
      location: "Austin, TX",
      summary:
        "Crafted responsive marketing sites, interactive product demos, and internal tooling.",
      achievements: [
        "Built interactive data visualizations and onboarding flows improving activation by 22%.",
      ],
    },
  ] satisfies ExperienceItem[],
};
