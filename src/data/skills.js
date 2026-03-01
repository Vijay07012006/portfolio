// src/data/skills.js
// Skills data with realistic fresher-level percentages

export const SKILL_CATEGORIES = [
  {
    id: "frontend",
    title: "Frontend Development",
    icon: "fa-desktop",
    skills: [
      { name: "HTML5",             pct: 87, years: "2 yrs" },
      { name: "CSS3",              pct: 83, years: "2 yrs" },
      { name: "JavaScript (ES6+)", pct: 79, years: "2 yrs" },
      { name: "Bootstrap 5",       pct: 82, years: "2 yrs" },
      { name: "React.js",          pct: 75, years: "1 yr"  },
    ],
  },
  {
    id: "backend",
    title: "Backend Knowledge",
    icon: "fa-server",
    skills: [
      { name: "Node.js",               pct: 65, years: "1 yr"  },
      { name: "Express.js",            pct: 62, years: "1 yr"  },
      { name: "JWT Authentication",    pct: 68, years: "1 yr"  },
      { name: "Bcrypt Hashing",        pct: 62, years: "6 mo"  },
      { name: "Protected Routes",      pct: 65, years: "1 yr"  },
    ],
  },
  {
    id: "database",
    title: "Database",
    icon: "fa-database",
    skills: [
      { name: "MongoDB",         pct: 65, years: "1 yr" },
      { name: "Mongoose ODM",    pct: 63, years: "1 yr" },
      { name: "Schema Design",   pct: 65, years: "1 yr" },
      { name: "SQL (Basics)",    pct: 45, years: "6 mo" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Others",
    icon: "fa-tools",
    skills: [
      { name: "Git",          pct: 72, years: "1.5 yr" },
      { name: "GitHub",       pct: 75, years: "1.5 yr" },
      { name: "REST APIs",    pct: 68, years: "1 yr"   },
      { name: "C Programming",pct: 72, years: "2 yrs"  },
      { name: "DSA in C",     pct: 58, years: "1.5 yr" },
      { name: "Windows OS",   pct: 85, years: "5 yrs"  },
    ],
  },
];

export const CURRENTLY_LEARNING = [
  "Next.js", "TypeScript", "Redux Toolkit", "Docker Basics", "AWS Fundamentals"
];
