export interface ProjectBase {
  uniqueId: string;
  img?: string;
  techs: string[];
  live?: string;
  source?: string;
  demo?: string;
  confidential?: boolean;
}

export interface ExperienceBase {
  id: number;
  company: string;
  companyUrl?: string;
  location: string;
  type: "onsite" | "remote" | "hybrid";
}

export interface SkillCategoryBase {
  id: number;
  icon: string;
  skills: string[];
}

export const sideProjectsBase: ProjectBase[] = [
  {
    uniqueId: "budgetBeam",
    techs: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Recharts"],
    live: "https://budgetbeam.vercel.app/",
    source: "https://github.com/Wahaj-Ali/finance-tracker",
  },
  {
    uniqueId: "fullstack_prcjt",
    img: "/assets/projects/homely-mockup.webp",
    techs: ["React", "SASS", "Ruby on Rails", "PostgreSQL"],
    live: "https://homelyheaven.netlify.app/",
    source: "https://github.com/Wahaj-Ali/homely-frontend",
  },
  {
    uniqueId: "everypenny",
    img: "/assets/projects/everypenny.webp",
    techs: ["Ruby", "CSS3", "Ruby on Rails", "PostgreSQL"],
    source: "https://github.com/Wahaj-Ali/every-penny",
  },
];

export const professionalProjectsBase: ProjectBase[] = [
  {
    uniqueId: "aiGrowthOs",
    techs: [
      "Next.js",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Supabase",
      "GoHighLevel",
      "OpenAI",
      "Meta Ads",
      "Google Ads",
    ],
    confidential: true,
  },
  {
    uniqueId: "cascadeStucco",
    techs: ["React", "Node.js", "Twilio", "OpenAI", "PostgreSQL", "AWS"],
  },
  {
    uniqueId: "cilaAi",
    img: "/assets/projects/cilaai.webp",
    techs: ["Next.js", "Node.js", "OpenAI", "FFmpeg", "YouTube API", "TikTok API", "Stripe"],
    demo: "https://www.loom.com/share/1470225e1e43478c95070d5e8a2a8b97",
  },
  {
    uniqueId: "drawingAnnotation",
    techs: ["React", "TypeScript", "React Konva", "Computer Vision", "PDF.js", "GitHub Packages"],
    confidential: true,
  },
];

export const freelanceProjectsBase: ProjectBase[] = [
  {
    uniqueId: "fullyConstructed",
    img: "/assets/projects/fully-constructed.webp",
    techs: ["React", "CSS", "JSX"],
    live: "https://www.fullyconstructed.com/",
  },
  {
    uniqueId: "instantlyInsured",
    img: "/assets/projects/instantly-insured.webp",
    techs: ["React", "CSS", "Framer Motion", "Swiper JS"],
    live: "https://www.instantlyinsured.com",
  },
  {
    uniqueId: "instantlyScaled",
    img: "/assets/projects/instantly-scaled.webp",
    techs: ["React", "CSS", "Framer Motion", "Swiper JS"],
    live: "https://www.instantlyscaled.com",
  },
];

export const skillCategoriesBase: SkillCategoryBase[] = [
  {
    id: 1,
    icon: "layout",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Redux Toolkit",
      "Tailwind CSS",
      "Material UI",
      "Framer Motion",
      "GSAP",
      "React Konva",
    ],
  },
  {
    id: 2,
    icon: "server",
    skills: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "Ruby on Rails",
      "REST APIs",
      "Auth & RBAC",
      "Webhooks",
      "Background jobs",
    ],
  },
  {
    id: 3,
    icon: "database",
    skills: ["PostgreSQL", "MongoDB", "Prisma", "Supabase", "Firebase Firestore"],
  },
  {
    id: 4,
    icon: "sparkles",
    skills: [
      "OpenAI",
      "LLM integrations",
      "Cursor IDE",
      "AI-driven development",
      "GoHighLevel",
      "AI call agents (Vapi)",
      "SMS & email outreach agents",
      "Prompt engineering",
      "AI SaaS",
      "Custom CRM builds",
      "Workflow automation",
      "Computer vision tools",
    ],
  },
  {
    id: 5,
    icon: "cloud",
    skills: ["AWS EC2", "AWS S3", "AWS RDS", "Docker", "GitHub Actions", "Blue-green deployment", "Vercel", "Netlify", "Render"],
  },
  {
    id: 6,
    icon: "puzzle",
    skills: [
      "GoHighLevel",
      "Instantly",
      "HeyReach",
      "QuickBooks",
      "Meta Ads",
      "Google Ads",
      "RingCentral",
      "JustCall",
      "Stripe",
      "Twilio",
      "Google Maps",
      "Sanity",
      "Strapi",
      "Payload CMS",
      "Mailchimp",
    ],
  },
];

export const experienceBase: ExperienceBase[] = [
  {
    id: 5,
    company: "Fiverr & Upwork",
    location: "Remote",
    type: "remote",
  },
  {
    id: 1,
    company: "Neuralogic",
    location: "US",
    type: "remote",
  },
  {
    id: 2,
    company: "Neuralogic",
    location: "US",
    type: "remote",
  },
  {
    id: 3,
    company: "SQA Agency",
    companyUrl: "https://www.linkedin.com/company/sqaagency/",
    location: "Islamabad, PK",
    type: "onsite",
  },
  {
    id: 4,
    company: "Seven Koncepts",
    companyUrl: "https://www.linkedin.com/company/seven-koncepts",
    location: "Rawalpindi, PK",
    type: "onsite",
  },
  {
    id: 6,
    company: "Apex Games",
    companyUrl: "https://www.linkedin.com/company/apexvideogames/",
    location: "St Paul, Minnesota, US",
    type: "remote",
  },
];
