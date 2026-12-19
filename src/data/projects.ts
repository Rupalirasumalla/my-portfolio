
export type Project = {
  number: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  workflow: string[];
  techStack: string[];
  status: "Prototype" | "In Development" | "Concept";
  github: string;
  liveDemo: string;
};

export const projects: Project[] = [
  {
    number: "01",
    slug: "knowledge-graph-ai",
    name: "Knowledge Graph AI",
    category: "AI / KNOWLEDGE EXTRACTION",
    description:
      "An AI-powered system designed to extract meaningful information from documents and represent relationships through knowledge graphs.",
    overview:
      "A document intelligence project focused on extracting information from PDF documents and representing meaningful entities and relationships as a knowledge graph.",
    problem:
      "Important information in documents is often unstructured and difficult to explore as connected knowledge.",
    solution:
      "Use AI-based information extraction to identify relevant entities and relationships and organize them into a knowledge graph.",
    features: [],
    workflow: [],
    techStack: ["Python", "Ollama", "AI", "Knowledge Graphs"],
    status: "Prototype",
    github: "",
    liveDemo: "",
  },
  {
    number: "02",
    slug: "legal-ai",
    name: "LegalAI",
    category: "AI / LEGAL TECHNOLOGY",
    description:
      "An AI-powered legal assistance platform connecting people with legal information and lawyer discovery features.",
    overview:
      "A legal assistance platform intended to make legal information more accessible and help users discover lawyers.",
    problem:
      "Finding accessible legal information and suitable legal assistance can be difficult for people with limited resources.",
    solution:
      "Combine AI-powered legal guidance with lawyer discovery features in one platform.",
    features: [],
    workflow: [],
    techStack: ["Next.js", "Gemini", "Supabase", "AI"],
    status: "In Development",
    github: "",
    liveDemo: "",
  },
  {
    number: "03",
    slug: "wealthwise-ai",
    name: "WealthWise AI",
    category: "AI / FINANCIAL TECHNOLOGY",
    description:
      "A personal finance concept designed to help users understand savings, investment allocation and potential future returns.",
    overview:
      "A personal finance concept exploring how AI can help people understand savings and long-term financial planning.",
    problem:
      "People who are new to financial planning may find it difficult to understand savings, investment allocation and projected returns.",
    solution:
      "Explore an interface that calculates possible savings and investment outcomes based on user-provided financial information.",
    features: [],
    workflow: [],
    techStack: ["AI", "Finance", "Analytics"],
    status: "Concept",
    github: "",
    liveDemo: "",
  },
  {
    number: "04",
    slug: "social-media-dashboard",
    name: "Social Media Dashboard",
    category: "DATA / SOCIAL ANALYTICS",
    description:
      "A dashboard concept for bringing social media performance metrics, engagement insights and account analytics into one interface.",
    overview:
      "A social media analytics dashboard concept.",
    problem:
      "To be defined based on the actual project requirements.",
    solution:
      "To be defined based on the actual implementation.",
    features: [],
    workflow: [],
    techStack: ["Dashboard", "Analytics", "Data Visualization"],
    status: "Concept",
    github: "",
    liveDemo: "",
  },
  {
    number: "05",
    slug: "intellitradex",
    name: "IntelliTradeX",
    category: "TRADING / TECHNOLOGY",
    description:
      "A trading-focused project exploring intelligent interfaces and data-driven financial insights.",
    overview:
      "A trading technology project entry. Detailed functionality is yet to be documented.",
    problem:
      "To be defined based on the actual project requirements.",
    solution:
      "To be defined based on the actual implementation.",
    features: [],
    workflow: [],
    techStack: ["Trading", "Technology", "Analytics"],
    status: "Concept",
    github: "",
    liveDemo: "",
  },
  {
    number: "06",
    slug: "iiot-synchronization-system",
    name: "IIoT Synchronization System",
    category: "INDUSTRIAL / INTERNET OF THINGS",
    description:
      "An industrial IoT synchronization system focused on connecting devices and coordinating data exchange across industrial environments.",
    overview:
      "An industrial IoT project entry focused on device synchronization and data exchange.",
    problem:
      "To be defined based on the actual project requirements.",
    solution:
      "To be defined based on the actual implementation.",
    features: [],
    workflow: [],
    techStack: ["IIoT", "IoT", "Synchronization", "Automation"],
    status: "Concept",
    github: "",
    liveDemo: "",
  },
];
