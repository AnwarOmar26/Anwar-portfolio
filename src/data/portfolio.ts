export const person = {
  name: "Anwar Omar",
  email: "anwaromar727@gmail.com",
  github: "https://github.com/AnwarOmar26",
  linkedin: "https://www.linkedin.com/in/anwar-omar",
  location: "Tripoli, Lebanon",
};
export const artwork: Record<string, { file: string; alt: string }> = {
  agents: {
    file: "orchestration-studio-v3.webp",
    alt: "Dark orchestration studio interface with a branching vertical workflow, agent inspector, and execution console",
  },
  sensors: {
    file: "sensor-placement-app-v2.webp",
    alt: "Sensor placement web app concept with a two-dimensional grid, sensor points, SHAP feature importance, and explainability output",
  },
  learning: {
    file: "foxvoid-learning-v2.webp",
    alt: "Arabic Foxvoid learning roadmap redesign concept with foundations branching into SOC, penetration testing, and GRC",
  },
  rmi: {
    file: "rmi-supervision-concept.webp",
    alt: "Java RMI supervisor–student management interface concept with assignments and a supervision workspace",
  },
  oud: {
    file: "sidr-sillage-storefront-v2.webp",
    alt: "Sidr & Sillage oud and perfume website with amber bottles, oud wood photography, and its fragrance collection",
  },
};
export const projects = [
  {
    slug: "foxvoid-security",
    title: "Foxvoid Security",
    category: "Web engineering",
    status: "Live website",
    description:
      "A digital home for a cybersecurity company, built with Next.js and a considered motion system.",
    stack: ["Next.js 16", "React", "TypeScript", "Tailwind CSS", "GSAP"],
    role: "Software engineering and development of the company website.",
    approach: [
      "A corporate website built with Next.js 16, React, and TypeScript.",
      "Tailwind CSS for the interface and GSAP for motion.",
    ],
    outcome: "The company website is live at foxvoidsecurity.com.",
    live: "https://foxvoidsecurity.com/",
    color: "blue",
    visual: "brand",
  },
  {
    slug: "agent-orchestration",
    title: "AI agent orchestration",
    category: "Backend & AI engineering",
    status: "Professional work",
    description:
      "Backend services, tool integrations, and retrieval workflows for the UbilityAI multi-agent platform.",
    stack: [
      "Python",
      "Flask",
      "PostgreSQL",
      "CrewAI",
      "LangChain",
      "LangGraph",
      "WebSockets",
      "RAG",
    ],
    role: "AI and backend engineering as part of the UbilityAI team. This platform is company work, not a solely owned product.",
    approach: [
      "Built backend services and REST APIs for creating and running AI agent systems.",
      "Developed tools for email, file processing, search, database queries, and HTTP requests.",
      "Implemented retrieval workflows with embeddings, Weaviate, and Pinecone.",
      "Supported streaming responses and real-time agent interactions using WebSockets.",
      "Improved validation, error handling, logging, and workflow reliability; reduced unnecessary LLM calls and token usage.",
    ],
    outcome:
      "Contributed to the no-code orchestration platform during June 2025–February 2026. No private product screens or customer data are shown.",
    color: "sky",
    visual: "agents",
  },
  {
    slug: "wireless-iot",
    title: "Explainable sensor placement",
    category: "Machine learning & research",
    status: "Academic project",
    description:
      "An end-to-end ML and explainable AI system for wireless IoT sensor placement.",
    stack: ["Python", "FastAPI", "Machine Learning", "XAI", "Simulation"],
    role: "Final-year research project at Institut Polytechnique de Paris, as documented in the software engineering CV.",
    approach: [
      "Created a Python simulation application and automated dataset generation.",
      "Developed a FastAPI backend and web interface for prediction and fitness evaluation.",
      "Presented explainable AI visualizations to help interpret placement predictions.",
    ],
    outcome:
      "Built an end-to-end research system combining simulation, prediction, fitness evaluation, and explainability. The interface is a redesigned concept based on the supplied application screenshots; charts illustrate the analysis tools and do not assert new research results.",
    color: "sage",
    visual: "sensors",
  },
  {
    slug: "cybersecurity-learning",
    title: "Foxvoid learning platform",
    category: "Education & security",
    status: "In development",
    description:
      "An Arabic cybersecurity learning platform with a foundations-first roadmap and specialized security learning paths.",
    stack: ["Next.js 16", "React", "TypeScript", "HTML", "CSS", "JavaScript"],
    role: "Co-founder and software engineer at Foxvoid, developing educational platforms, technical courses, and interactive cybersecurity labs.",
    approach: [
      "An ongoing Arabic learning platform inspired by hands-on cybersecurity education.",
      "The supplied website screenshot shows Software Fundamentals and Pre Security leading into SOC, penetration testing, and GRC paths.",
      "Interactive labs use HTML, CSS, and JavaScript. The production backend is not specified.",
    ],
    outcome:
      "In development. Presented as one learning platform. The visual is a redesign concept based on the supplied roadmap screenshot, rather than a production capture.",
    color: "sand",
    visual: "learning",
  },
  {
    slug: "java-rmi-supervision",
    title: "Supervisor–student system",
    category: "Distributed systems",
    status: "University project",
    description:
      "A Java application using remote method invocation for supervisor–student management and communication.",
    stack: ["Java", "RMI", "Distributed applications"],
    role: "Developed the supervisor–student management system as a university project documented in the software engineering CV.",
    approach: [
      "Used Java RMI to support interactions between supervisors and students.",
      "Applied remote method invocation to a distributed management application.",
    ],
    outcome:
      "A university software project described in the supplied CV. The interface is an illustrative presentation of the management use case, rather than a verified screenshot of the original application.",
    color: "slate",
    visual: "rmi",
  },
  {
    slug: "oud-perfume-storefront",
    title: "Sidr & Sillage",
    category: "E-commerce website",
    status: "Website project",
    description:
      "An oud and perfume storefront with refined product photography, a warm editorial identity, and clear collection browsing.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    role: "Brand naming, storefront visual design, and product presentation for Sidr & Sillage.",
    approach: [
      "An ivory, olive, and brass palette gives the storefront a restrained boutique identity.",
      "The homepage introduces the brand through amber perfume photography and oud wood, with a direct path to the collection.",
      "Clear product names and a simple collection layout bring oud oils, perfumes, and oud wood together.",
    ],
    outcome:
      "A branded storefront presentation for Sidr & Sillage, connecting oud, perfume oils, and fragrances through one cohesive website design.",
    color: "clay",
    visual: "oud",
  },
];
export const experience = [
  {
    company: "MAGNOOS Information Systems",
    role: "Data Engineer",
    date: "Nov 2026 — Present",
    text: "Working in Data Engineering at MAGNOOS Information Systems, with a focus on enterprise data systems, data processing, and integration.",
    tags: ["Data engineering", "Data processing", "Integration"],
  },
  {
    company: "Foxvoid Academy / Foxvoid Security",
    role: "Co-Founder & Software Engineer",
    date: "Mar 2026 — Present",
    text: "Co-founding Foxvoid Security and developing its web applications, AI and security software, and cybersecurity learning products. Work spans the original Foxvoid Academy and a newer cybersecurity learning platform with interactive technical labs.",
    tags: ["Software engineering", "Cybersecurity", "Education"],
  },
  {
    company: "UbilityAI",
    role: "AI Engineer",
    date: "Jun 2025 — Feb 2026",
    text: "Developed backend services for a no-code AI agent orchestration platform. Built custom tools, RAG workflows, LLM integrations, and real-time streaming interactions; supported agent workflows and backend reliability.",
    tags: ["Python", "Flask", "CrewAI", "PostgreSQL"],
  },
  {
    company: "Cognios Tech",
    role: "AI Engineer Intern",
    date: "Sep 2024 — Nov 2024",
    text: "Developed AI voice assistants with Twilio, Vapi, FastAPI, and Airtable, and built chatbots using LangChain.",
    tags: ["Voice AI", "FastAPI", "LangChain"],
  },
];

// Curated from the public GitHub profile and the existing portfolio, reviewed 2026-11-27.
// Profile-listed tools describe the wider toolkit, not a claim of production experience.
export const expertise = [
  ["AI engineering", "Python", "PyTorch", "LangChain", "LangGraph", "CrewAI", "RAG & LLM integration"],
  ["Data engineering", "SQL", "PostgreSQL", "MySQL", "Apache Spark", "Hadoop", "Data processing & integration"],
  ["Backend & software", "FastAPI", "Flask", "SQLAlchemy", "React / Next.js", "TypeScript", "WebSockets", "pytest"],
  ["Infrastructure", "Docker", "Kubernetes", "Linux", "AWS"],
  ["Cybersecurity", "Web application security", "OWASP Top 10", "AI security & prompt injection"],
  ["Game development", "Godot", "GDScript"],
];
export const skillNotes = [
  "AI-agent orchestration, retrieval workflows, and LLM integrations at UbilityAI, alongside personal AI implementation studies.",
  "Current data engineering at MAGNOOS, with a focus on data processing and integration. Apache Spark and Hadoop are also listed in my GitHub toolkit.",
  "Backend services, real-time integrations, and web applications across professional work and personal projects.",
  "A concise infrastructure toolkit drawn from my existing portfolio and GitHub profile.",
  "Application security and AI security through Foxvoid's software and cybersecurity learning work.",
  "Godot and GDScript for Heir of Nothing, an original game in development.",
];
export const repositoryShowcase = [
  {
    name: "Transformers Architecture",
    category: "AI implementation study",
    description: "An implementation study of Attention Is All You Need, covering self-attention, encoder–decoder architecture, and positional encoding.",
    technologies: ["Jupyter Notebook", "Transformers", "Self-attention"],
    href: "https://github.com/AnwarOmar26/Transformers-Architecture",
  },
];
export const game = {
  title: "Heir of Nothing",
  tagline: "When memory fades, destiny remains.",
  description: "A nameless wanderer awakens with no memory of his past. In a world of ancient kingdoms, buried secrets, and uncertain loyalties, every step brings him closer to a truth he may not be ready to face.",
  pageTagline: "A past forgotten. A world that remembers.",
  pageDescription: "An original dark fantasy RPG following a nameless wanderer through a world of forgotten histories, ancient kingdoms, and truths waiting to be uncovered.",
  href: "/projects/heir-of-nothing/",
};