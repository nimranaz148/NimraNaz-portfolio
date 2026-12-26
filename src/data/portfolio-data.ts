import type { PortfolioData } from "@/types";

const coreSkillsList = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "PostgreSQL",
  "Tailwind CSS",
  "GraphQL",
  "AWS",
  "Docker",
];

const experienceItemsList = [
  {
    id: "exp-1",
    company: "Freelance & Client Projects",
    role: "Full-Stack Web Developer",
    type: "freelance" as const,
    startDate: "2024",
    endDate: "Present",
    description: [
      "Designed and deployed production-ready web solutions for clients including Divine Group corporate website",
      "Engineered responsive, accessible frontend architectures using Next.js, React, and Tailwind CSS",
      "Handled domain deployment on Vercel and optimized performance for fast, smooth user experiences",
    ],
    metrics: ["Live Client Work", "Next.js", "Vercel"],
    accentCard: false,
  },
  {
    id: "exp-2",
    company: "Independent AI & Web Building",
    role: "Agentic AI & Full-Stack Builder",
    type: "full-time" as const,
    startDate: "2024",
    endDate: "Present",
    description: [
      "Developing practical full-stack web applications integrating modern AI workflows and automation tools",
      "Built specialized platforms including AI Service Marketplace and PromptVault prompt management system",
      "Active participant in tech hackathons including Physical AI & Humanoid Robotics showcase",
    ],
    metrics: ["AI Marketplace", "PromptVault", "Hackathons"],
    accentCard: true,
  },
  {
    id: "exp-3",
    company: "Panaversity",
    role: "Certified Agentic AI & Full-Stack Development",
    type: "training" as const,
    startDate: "2023",
    endDate: "Present",
    description: [
      "Rigorous hands-on training in Agentic AI, Large Language Models (LLMs), Python, and Prompt Engineering",
      "Mastered modern full-stack web engineering using Next.js App Router, TypeScript, React, and Tailwind CSS",
      "Earned official course certifications and developed real-world AI-integrated projects and hackathon submissions",
    ],
    metrics: ["Panaversity Certified", "Agentic AI", "Next.js"],
    accentCard: false,
    url: "https://panaversity.org/",
  },
  {
    id: "exp-4",
    company: "University of Karachi",
    role: "Bachelor of Science in Computer Science (BSCS)",
    type: "training" as const,
    startDate: "2019",
    endDate: "2023",
    description: [
      "Completed a four-year computer science degree covering programming, data structures, algorithms, databases, and software engineering",
      "Built a strong foundation in computing fundamentals that underpins full-stack development and Agentic AI work",
    ],
    metrics: ["BSCS", "Computer Science"],
    accentCard: true,
  },
  {
    id: "exp-5",
    company: "Sir Syed Government Girls College",
    role: "Intermediate (F.Sc)",
    type: "training" as const,
    startDate: "2017",
    endDate: "2019",
    description: [
      "Completed higher secondary education building strong analytical and mathematical problem-solving foundations",
      "Cultivated dedication to computer technologies, autonomous agents, and software engineering",
    ],
    metrics: ["F.Sc Science", "Analytical Thinking"],
    accentCard: false,
  },
];

export const portfolioData: PortfolioData = {
  // ─── Site Config ────────────────────────────────────────────
  siteConfig: {
    name: "NIMRA Naz",
    author: "NIMRA Naz",
    firstName: "Nimra",
    lastName: "Naz",
    monogram: "NN",
    role: "Full-Stack Developer",
    tagline: "Building digital experiences that matter",
    email: "nimranaz148@gmail.com",
    location: "Karachi, Pakistan",
    socialLinks: [
      { platform: "GitHub", name: "GitHub", url: "https://github.com/nimranaz148", icon: "Github" },
      { platform: "LinkedIn", name: "LinkedIn", url: "https://www.linkedin.com/in/nimra-naz-671ab32b9/", icon: "Linkedin" },
      { platform: "Twitter", name: "Twitter", url: "https://x.com/NazNimranaz148", icon: "Twitter" },
      { platform: "Email", name: "Email", url: "mailto:nimranaz148@gmail.com", icon: "Mail" },
    ],
  },

  // ─── Hero ───────────────────────────────────────────────────
  hero: {
    greeting: "Hello, I'm",
    role: "Full-Stack Developer",
    description: "A passionate full-stack developer crafting high-performance web applications with modern technologies.",
    introLines: [
      "A passionate full-stack developer crafting high-performance",
      "web applications with modern technologies.",
    ],
    primaryCTA: { label: "View Projects", href: "#projects" },
    secondaryCTA: { label: "Contact Me", href: "#contact" },
    coreSkills: coreSkillsList,
    skills: coreSkillsList,
  },

  // ─── About ──────────────────────────────────────────────────
  about: {
    sectionNumber: "01",
    headline: "Crafting Code with Purpose & Precision",
    storyParagraphs: [
      "I'm a full-stack developer with a passion for building modern, scalable web applications. With a background in frontend development and ongoing learning in backend development and Agentic AI, I bring both technical skills and creative thinking to every project.",
      "My journey started with a fascination for how things work on the web. Today, I'm expanding my expertise across React, Next.js, Node.js, Python, databases, and AI technologies — always focusing on building practical and user-friendly applications.",
      "When I'm not coding, you'll find me working on real-world projects, exploring Agentic AI and automation, or learning new technologies to push my skills further and create more intelligent solutions for the web.",
    ],
    personalFacts: [
      { label: "Academics", value: "BSCS, University of Karachi" },
      { label: "Certifications", value: "Panaversity Certified (Agentic AI & Web)" },
      { label: "Technology", value: "React, Next.js, Node.js, Python & AI" },
      { label: "Focus", value: "Agentic AI, Automation & AI Applications" },
      { label: "Building", value: "Full-Stack & AI-Powered Applications" },
      { label: "Goal", value: "Growing as an Agentic AI Developer" },
    ],
  },

  // ─── Experience ─────────────────────────────────────────────
  experience: {
    sectionNumber: "02",
    headline: "My Journey & Practical Experience",
    sectionTitle: "My Journey & Practical Experience",
    items: experienceItemsList,
    jobs: experienceItemsList,
  },

  // ─── Projects ───────────────────────────────────────────────
  projects: {
    sectionNumber: "03",
    headline: "Selected Work",
    title: "Selected Work",
    tickerText: "FEATURED PROJECTS • CASE STUDIES • OPEN SOURCE •",
    items: [
      {
        id: "proj-1",
        title: "Divine Group Corporate Website",
        category: "Client Work",
        description:
          "A modern, responsive corporate website built for a local client featuring clean brand aesthetics, interactive services showcase, and structured inquiry workflows.",
        techTags: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Vercel"],
        outcomes: "Deployed live in production with fast load times and clean responsive UI",
        liveUrl: "https://divine-group-website.vercel.app/",
        sourceUrl: "https://github.com/nimranaz148/divine-group-website",
        featured: true,
      },
      {
        id: "proj-hunar",
        title: "Hunar — AI Business Partner for Women Entrepreneurs",
        category: "Agentic AI & Full-Stack",
        description:
          "An AI business partner for Pakistani women starting home-based businesses. Founders chat in Roman Urdu or English to get a business plan, pricing, and a 30-day launch roadmap, plus a content calendar with Roman Urdu captions. A marketplace of admin-approved mentors steps in where the AI stops, and a weekly AI coach reviews progress.",
        techTags: ["Next.js", "FastAPI", "OpenAI Agents SDK", "Gemini 2.5 Flash", "PostgreSQL (Supabase)", "Tavily Search"],
        outcomes: "Twelve specialist agents under one orchestrator, with three human approval gates",
        liveUrl: "https://hunar-ai-six.vercel.app/",
        sourceUrl: "https://github.com/nimranaz148/Hunar-Ai",
        videoUrl: "/projects/hunar-ai.mp4",
        posterUrl: "/projects/hunar-ai-poster.jpg",
        videoAspect: "16/9",
        featured: true,
      },
      {
        id: "proj-2",
        title: "Atelier AI — AI Service Marketplace",
        category: "Agentic AI & Full-Stack",
        description:
          "A multi-agent marketplace for booking local service providers in Pakistan. Customers ask by voice or chat in Roman Urdu, Urdu, or English (\"Mujhe AC technician chahiye\"), and AI agents parse the intent, find nearby providers, rank them, and confirm the booking. Customer, provider, and admin dashboards share one connected system.",
        techTags: ["Next.js", "FastAPI", "OpenAI Agents SDK", "Vapi Voice AI", "Supabase PostGIS", "Celery & Redis"],
        outcomes: "Five-agent pipeline (intent, discovery, ranking, booking, follow-up) with live agent traces",
        sourceUrl: "https://github.com/nimranaz148/ai-service-marketplace",
        videoUrl: "/projects/ai-service-marketplace.mp4",
        posterUrl: "/projects/ai-service-marketplace-poster.jpg",
        featured: true,
      },
      {
        id: "proj-3",
        title: "PromptVault — AI Prompt Repository",
        category: "AI & Productivity",
        description:
          "A dedicated repository tool for saving, categorizing, and managing high-quality system prompts and templates for LLMs, Agentic AI agents, and content creators.",
        techTags: ["Next.js", "React", "TypeScript", "Prompt Engineering", "Tailwind"],
        outcomes: "Streamlines prompt management and reusable AI template workflows",
        sourceUrl: "https://github.com/nimranaz148/promptVault",
        featured: true,
      },
      {
        id: "proj-4",
        title: "Nike Store E-Commerce Platform",
        category: "E-Commerce & Hackathon",
        description:
          "A modern Nike-themed e-commerce web platform featuring dynamic product showcases, interactive shopping cart, category filtering, and responsive checkout UI.",
        techTags: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Vercel"],
        outcomes: "Deployed live on Vercel with responsive product catalog, cart workflows, and fast page load times",
        liveUrl: "https://hackthaon-2025.vercel.app/",
        sourceUrl: "https://github.com/nimranaz148/hackthaon-2025",
        featured: true,
      },
      {
        id: "proj-5",
        title: "Doctor Appointment Booking System",
        category: "Web Application",
        description:
          "A healthcare web app facilitating patient scheduling, doctor specialty search, availability check, and intuitive appointment booking interface.",
        techTags: ["React", "Next.js", "TypeScript", "Form Validation", "Tailwind CSS"],
        outcomes: "Intuitive scheduling experience with responsive appointment booking workflows",
        sourceUrl: "https://github.com/nimranaz148/doctor-appoinement-project",
        featured: false,
      },
      {
        id: "proj-6",
        title: "Physical AI & Humanoid Robotics Portal",
        category: "Hackathon Project",
        description:
          "A hackathon project exploring the frontier of Physical AI and humanoid robotics, presenting interactive technical overviews, hardware specs, and autonomous agents.",
        techTags: ["Next.js", "React", "Tailwind CSS", "Vercel", "Robotics & AI"],
        outcomes: "Deployed live hackathon project spotlighting embodied artificial intelligence",
        liveUrl: "https://hackathon-update.vercel.app/",
        sourceUrl: "https://github.com/nimranaz148/hackathon-Physical-AI-Humanoid-Robotics",
        featured: true,
      },
      {
        id: "proj-7",
        title: "Dashboard Live — Analytics Platform",
        category: "SaaS Dashboard",
        description:
          "A modern administrative dashboard featuring real-time metrics, interactive data charts, clean metric summary cards, and responsive sidebar navigation.",
        techTags: ["React", "Next.js", "Tailwind CSS", "TypeScript", "Data Charts"],
        outcomes: "Clean visual data presentation with modern modular dashboard UI",
        sourceUrl: "https://github.com/nimranaz148/dashboard-live",
        featured: false,
      },
    ],
  },

  // ─── Skills ─────────────────────────────────────────────────
  skills: {
    sectionNumber: "04",
    number: "04",
    headline: "Tools & Technologies",
    title: "Tools & Technologies",
    categories: [
      {
        id: "ai",
        name: "Agentic AI",
        title: "Agentic AI",
        description: "Building intelligent agents, LLM integrations, and automated workflows",
        skills: [
          "Agentic AI",
          "Prompt Engineering",
          "OpenAI API",
          "OpenAI Agents SDK",
          "Gemini API",
          "Python",
          "FastAPI",
          "Autonomous Agents",
          "LangChain",
          "AI Automation",
        ],
      },
      {
        id: "frontend",
        name: "Frontend",
        title: "Frontend",
        description: "Building responsive, accessible, and performant user interfaces",
        skills: [
          "React",
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "GSAP",
          "Framer Motion",
          "HTML5",
          "CSS3",
          "Redux",
          "Zustand",
        ],
      },
      {
        id: "backend",
        name: "Backend",
        title: "Backend",
        description: "Designing scalable APIs and server-side architectures",
        skills: [
          "Node.js",
          "Python",
          "Express",
          "FastAPI",
          "GraphQL",
          "REST APIs",
          "PostgreSQL",
          "MongoDB",
          "Prisma",
        ],
      },
      {
        id: "tools",
        name: "Tools & Workflow",
        title: "Tools & Workflow",
        description: "Productivity tools and deployment workflows",
        skills: [
          "Git",
          "GitHub",
          "VS Code",
          "Vercel",
          "Figma",
          "Postman",
          "Docker",
          "ESLint",
        ],
      },
    ],
  },

  // ─── Achievements ───────────────────────────────────────────
  achievements: {
    sectionNumber: "05",
    headline: "Certifications & Milestones",
    items: [
      {
        id: "ach-1",
        title: "Panaversity Certified in Agentic AI & Web",
        description: "Certified in Applied Generative AI, Agentic AI engineering, and modern Next.js/React full-stack development through Panaversity.",
        type: "certification",
        date: "2024",
        stat: "Certified",
        organization: "Panaversity",
        url: "https://panaversity.org/",
        featured: true,
      },
      {
        id: "ach-2",
        title: "Physical AI & Humanoid Robotics Hackathon",
        description: "Developed and launched an embodied intelligence showcase portal for the Physical AI & Humanoid Robotics Hackathon.",
        type: "competition",
        date: "2024",
        stat: "Hackathon",
        organization: "Hackathon",
      },
      {
        id: "ach-3",
        title: "Divine Group Corporate Website Delivery",
        description: "Engineered and deployed a production corporate web solution for local client Divine Group on Vercel.",
        type: "award",
        date: "2024",
        stat: "Client",
      },
      {
        id: "ach-4",
        title: "Open Source Creator (6+ Projects)",
        description: "Authored and published 6+ full-stack and AI repositories on GitHub including AI Marketplace, PromptVault, and Dashboards.",
        type: "leadership",
        stat: "6+ Repos",
      },
      {
        id: "ach-5",
        title: "BSCS Graduate, University of Karachi",
        description: "Graduated with a Bachelor of Science in Computer Science from the University of Karachi, after completing F.Sc at Sir Syed Government Girls College.",
        type: "fellowship",
        date: "2023",
        stat: "BSCS",
        organization: "University of Karachi",
      },
      {
        id: "ach-6",
        title: "AI Prompt Architecture & Vault Creation",
        description: "Designed PromptVault, a dedicated repository for curated system prompts, agent workflows, and LLM templates.",
        type: "publication",
        date: "2024",
        stat: "AI/LLM",
      },
    ],
  },

  // ─── Contact ────────────────────────────────────────────────
  contact: {
    sectionNumber: "06",
    headline: "Let's Work Together",
    subheadline: "Have a project in mind? I'd love to hear about it. Drop me a message and let's create something amazing.",
    socialLinks: [
      { platform: "GitHub", name: "GitHub", url: "https://github.com/nimranaz148", icon: "Github" },
      { platform: "LinkedIn", name: "LinkedIn", url: "https://www.linkedin.com/in/nimra-naz-671ab32b9/", icon: "Linkedin" },
      { platform: "Twitter", name: "Twitter", url: "https://x.com/NazNimranaz148", icon: "Twitter" },
      { platform: "Email", name: "Email", url: "mailto:nimranaz148@gmail.com", icon: "Mail" },
    ],
    socials: {
      github: "https://github.com/nimranaz148",
      linkedin: "https://www.linkedin.com/in/nimra-naz-671ab32b9/",
      twitter: "https://x.com/NazNimranaz148",
      email: "mailto:nimranaz148@gmail.com",
    },
    // Cal.com booking path (the part after cal.com/), e.g. "your-username/30min".
    // The "Book a call" card stays hidden until this is filled in.
    calLink: "nimra-naz-xsh3bl/30min",
  },

  // ─── Footer ─────────────────────────────────────────────────
  footer: {
    focusAreas: ["Full-Stack Web", "Agentic AI & LLMs", "Next.js & React", "Client & Open Source"],
    statusText: "// AVAILABLE FOR NEW PROJECTS",
    location: "Karachi, Pakistan",
    availability: "Available for projects",
    roleSubtitle: "Full-Stack Developer",
    copyright: `© ${new Date().getFullYear()} NIMRA Naz. All rights reserved.`,
  },
};
