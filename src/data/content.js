export const PERSONAL_INFO = {
  name: "Joel Vegas Romero",
  title: "Data & AI Engineer",
  subtitle: "v2.0.26",
  tagline: "Arquitecto de sistemas de datos. Transformando pipelines complejos en arquitecturas escalables y limpias.",
  bio: "Ingeniero enfocado en la pureza del dato y la eficiencia algorítmica. Mi enfoque combina patrones de diseño clásicos con arquitecturas modernas de IA. Creo que el código limpio no es un lujo, es una necesidad.",
  age: 21,
  location: "España",
  email: "j.vegasromero.2004@gmail.com",
  github: "https://github.com/joelvegasromero",
  linkedin: "https://linkedin.com/in/joelvegasromero",
  youtube: "#",
  principles: ["Clean Architecture", "SOLID / DRY", "Data Integrity first", "Test-Driven Development"],
  currently: ["Construyendo en Python/IA", "Explorando LLMOps", "Deep diving en Rust"],
};

export const PROJECTS = [
  {
    id: "p1",
    title: "Neural ETL Pipeline",
    tech: ["Python", "Spark", "AWS", "Airflow"],
    desc: "Procesamiento distribuido de 1TB+ de datos diarios con validación de esquemas en tiempo real y detección de anomalías mediante ML.",
    github: "#",
    live: null,
    status: "production",
    year: 2025,
    featured: true,
  },
  {
    id: "p2",
    title: "LLM Optimizer",
    tech: ["PyTorch", "FastAPI", "CUDA"],
    desc: "Reducción de latencia en un 40% mediante cuantización de pesos INT8 y técnicas de destilación de conocimiento para modelos de lenguaje.",
    github: "#",
    live: null,
    status: "production",
    year: 2025,
    featured: true,
  },
  {
    id: "p3",
    title: "DataLake Architect",
    tech: ["Snowflake", "dbt", "Terraform"],
    desc: "Diseño e implementación de un data lake medallion architecture (Bronze/Silver/Gold) para análisis en tiempo real con latencia sub-segundo.",
    github: "#",
    live: null,
    status: "production",
    year: 2024,
    featured: false,
  },
  {
    id: "p4",
    title: "Autonomous Monitoring",
    tech: ["Python", "LangChain", "Docker"],
    desc: "Sistema de monitoreo autónomo que usa LLMs para detectar, diagnosticar y proponer soluciones a incidencias en infraestructura de datos.",
    github: "#",
    live: null,
    status: "wip",
    year: 2026,
    featured: true,
  },
];
// src/data/content.js
export const experienceData = [
  {
    id: 1,
    role: "Data Engineer",
    company: "ITeC",
    period: "2025-PRESENT",
    description: "Diseño y ejecución de procesos ETL complejos y desarrollo de Agentes de Copilot. [cite: 33, 35, 37]"
  },
  {
    id: 2,
    role: "Becario de Desarrollo de Software",
    company: "GPA Innova",
    period: "2024-2025",
    description: "Automatización de análisis de datos y desarrollo de módulos en Python. [cite: 40, 42, 43]"
  }
];
export const BOOKS = [
  { id: "b1", title: "Clean Code", author: "Robert C. Martin", type: "Architecture", rating: 5 },
  { id: "b2", title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", type: "Data", rating: 5 },
  { id: "b3", title: "Thinking in Systems", author: "Donella Meadows", type: "Logic", rating: 4 },
  { id: "b4", title: "The Pragmatic Programmer", author: "Hunt & Thomas", type: "Engineering", rating: 5 },
  { id: "b5", title: "Deep Learning", author: "Goodfellow, Bengio, Courville", type: "AI/ML", rating: 4 },
];

export const VIDEOS = [
  { id: "v1", title: "Cómo estructurar un Data Lake escalable", url: "#" },
  { id: "v2", title: "Patrones de diseño en Python — Clean Architecture", url: "#" },
  { id: "v3", title: "De 0 a producción con LangChain", url: "#" },
];

export const TOOLS = {
  data: {
    label: "Data Engineering",
    color: "#00d4ff",
    items: [
      { name: "Python", level: 95 },
      { name: "Apache Spark", level: 85 },
      { name: "Airflow", level: 80 },
      { name: "Snowflake", level: 75 },
      { name: "dbt", level: 78 },
      { name: "PostgreSQL", level: 88 },
    ],
  },
  ai: {
    label: "AI & Machine Learning",
    color: "#00ff88",
    items: [
      { name: "PyTorch", level: 82 },
      { name: "HuggingFace", level: 80 },
      { name: "LangChain", level: 85 },
      { name: "OpenAI API", level: 90 },
      { name: "Pandas / NumPy", level: 95 },
    ],
  },
  infra: {
    label: "Infrastructure & DevOps",
    color: "#ff6b6b",
    items: [
      { name: "Docker", level: 88 },
      { name: "Terraform", level: 72 },
      { name: "AWS", level: 78 },
      { name: "Git / GitHub", level: 92 },
      { name: "FastAPI", level: 85 },
    ],
  },
};

export const IDOLS = [
  {
    name: "Bertram Gilfoyle",
    from: "Silicon Valley",
    quote: "I'm not a nihilist. I just believe the system is fundamentally broken.",
    trait: "Arquitectura sin compromisos",
  },
  {
    name: "Bruce Wayne",
    from: "Batman",
    quote: "It's not who I am underneath, but what I do that defines me.",
    trait: "Disciplina y propósito",
  },
  {
    name: "Sheldon Cooper",
    from: "The Big Bang Theory",
    quote: "I'm not crazy. My mother had me tested.",
    trait: "Precisión y rigor intelectual",
  },
  {
    name: "Mark Zuckerberg",
    from: "Meta / Real Life",
    quote: "Move fast and break things.",
    trait: "Velocidad de ejecución",
  },
  {
    name: "Elliot Alderson",
    from: "Mr. Robot",
    quote: "Is any of it real? I feel like I'm losing my mind.",
    trait: "Pensamiento sistémico profundo",
  },
];