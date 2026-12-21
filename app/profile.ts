export const email = "asjadusmani4@gmail.com";
export const github = "https://github.com/asjadusmani";
export const linkedin = "https://www.linkedin.com/in/asjad-usmani-8ba454250/";
export const leetcode = "https://leetcode.com/u/asjadusmani4/";
export const resume = "mailto:" + email + "?subject=R%C3%A9sum%C3%A9%20request";

export const projects = [
  {
    name: "Synapse",
    slug: "synapse",
    category: "AI learning platform",
    description: "A study workspace that turns notes into quizzes, flashcards and summaries.",
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Node.js", "Gemini"],
    problem:
      "After a lecture, a student has pages of notes but no quick way to find out what they remember.",
    approach:
      "I built a workspace where students can upload material, ask a tutor questions and generate a quiz from the same notes. A student can go back to the source, revise a section and try again.",
    detail:
      "The Next.js client talks to a Node.js API for accounts and saved notes. I separated the Gemini integration into a FastAPI service so I could change the generation logic independently of the rest of the app.",
    links: [{ label: "Source code", href: github + "/ai-study-companion" }],
  },
  {
    name: "NDEX",
    slug: "ndex",
    category: "Developer tools",
    description: "A workspace for exploring code dependencies, Git history and file changes.",
    stack: ["React", "TypeScript", "D3.js", "Express", "Supabase"],
    problem:
      "A file diff shows what changed. It can still be hard to see which other parts of a project rely on that file.",
    approach:
      "For our final-year engineering project, we brought code analysis, dependency diagrams and Git tracking into one workspace. A developer can compare revisions alongside a visual map of the codebase.",
    detail:
      "We used React and TypeScript for the interface, D3.js and Mermaid for visualizations, and an Express API for the backend. Separate views for code analysis and diffs let developers switch between the structure of a project and individual edits.",
    links: [
      { label: "Frontend", href: github + "/NDEX-frontend" },
      { label: "Backend", href: github + "/NDEX-backend" },
    ],
  },
  {
    name: "Stitch & Style",
    slug: "stitch",
    category: "E-commerce",
    description: "A custom clothing storefront with a live cart and Stripe checkout.",
    stack: ["React", "MongoDB", "Stripe", "Express", "Node.js"],
    problem:
      "When a shopper changes a clothing selection, they need to see exactly what they’re ordering before paying.",
    approach:
      "I connected product customization to a live shopping cart. Shoppers can adjust their order, see the cart update and review their selections before moving to Stripe checkout.",
    detail:
      "React handles immediate cart feedback. I built REST endpoints with Node.js, Express and MongoDB and used JWTs for authenticated requests. Stripe handles the payment step.",
    links: [{ label: "Visit storefront", href: "https://www.stitchandstyle.studio/" }],
  },
];

export const experience = [
  {
    focus: "Frontend engineering",
    tools: "React, TypeScript & Spring Boot APIs",
    text: "I build dashboards that let people explore the same data in different ways. A chart helps them spot a trend, while a table lets them check the individual records behind it. I connect those views to REST APIs and handle the loading, empty and error states.",
  },
  {
    focus: "Full-stack development",
    tools: "Node.js, Express & Prisma",
    text: "I’ve worked on both sides of a request, from the form a user fills in to the API that validates it and writes to the database. I like being able to follow an unexpected result all the way back to its source.",
  },
];

export const skills = [
  ["Frontend", "React, Next.js, TypeScript, Tailwind CSS, Redux Toolkit"],
  ["Backend", "Node.js, Express, FastAPI, REST APIs, Prisma"],
  ["Data & tools", "PostgreSQL, MongoDB, Git, Supabase, Vercel"],
];
