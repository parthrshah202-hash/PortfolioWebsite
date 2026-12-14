import { Project } from "@/types/content";

export const projects: Project[] = [
  {
    id: "finflow",
    title: "FinFlow",
    status: "in-progress",
    description:
      "ETL pipeline that normalizes financial data from PDF, CSV and Excel files into one PostgreSQL schema.",
    highlight: "Semantic mapper aligns 30+ schema variants with confidence scoring",
    stack: ["Python", "FastAPI", "PostgreSQL", "pgvector", "Sentence Transformers"],
    links: {},
  },
  {
    id: "pascquest",
    title: "PascQuest",
    status: "live",
    description:
      "DSA learning platform for PICT ACM, co-developed in a team of 7, with roster-gated login and admin roles.",
    highlight: "150+ students, 12,000+ MCQ responses, 3,500+ task completions",
    stack: ["React", "TypeScript", "Express", "PostgreSQL", "Prisma", "Firebase"],
    thumbnail: "/images/projects/pascquest-dashboard.png",
    videoUrl: "/videos/pascquest.mp4",
    links: {
      repo: "https://github.com/parthrshah202-hash/PASC-Bonus-Parth",
      demo: "https://pascquest.vercel.app/",
    },
  },
  {
    id: "synapsesync",
    title: "SynapseSync",
    status: "live",
    description:
      "Logs study sessions to Notion automatically, using SHA-256 hashing and fuzzy matching to handle duplicates.",
    highlight: "Four-stage guardrails with a human-review queue",
    stack: ["Python", "Gemini", "Notion API", "Google Drive API", "GitHub Actions"],
    thumbnail: "/images/projects/synapse-sync-dashboard.png",
    videoUrl: "/videos/synapsesync.mp4",
    links: {
      repo: "https://github.com/parthrshah202-hash/SynapseSync",
      demo: "https://synapssync.streamlit.app/",
    },
  },
  {
    id: "auto-schema-pipeline",
    title: "Auto Schema Pipeline",
    status: "live",
    description:
      "Upload a CSV to get an auto-created PostgreSQL table, AI-generated SQL insights and run history.",
    highlight: "Infers column types; tested on datasets of 50,000+ rows",
    stack: ["Python", "PostgreSQL", "Gemini API", "Streamlit", "Supabase"],
    thumbnail: "/images/projects/auto-schema-dashboard.png",
    videoUrl: "/videos/auto-schema-pipeline.mp4",
    links: {
      repo: "https://github.com/parthrshah202-hash/auto-schema-pipeline",
      demo: "https://auto-schema-pipeline.streamlit.app/",
    },
  },
  {
    id: "ai-coding-mentor",
    title: "AI Coding Mentor",
    status: "live",
    description:
      "A DSA hint engine that guides without handing over the solution.",
    highlight: "Layered hints that never give the answer away",
    stack: ["Python", "Streamlit", "Gemini API"],
    thumbnail: "/images/projects/coding-mentor-dashboard.png",
    videoUrl: "/videos/ai-coding-mentor.mp4",
    links: {
      repo: "https://github.com/parthrshah202-hash/DSA_MENTOR",
      demo: "https://dsamentor.streamlit.app/",
    },
  },
  {
    id: "log-data-pipeline",
    title: "Log Data Pipeline",
    status: "live",
    description:
      "Turns raw server logs into an interactive dashboard and reports.",
    highlight: "Four-stage pipeline feeding a nine-chart dashboard",
    stack: ["Python", "Streamlit"],
    thumbnail: "/images/projects/logdata-dashboard.png",
    videoUrl: "/videos/log-data-pipeline.mp4",
    links: {
      repo: "https://github.com/parthrshah202-hash/log-data-pipeline",
      demo: "https://log-data-pipeline-3aicicf8mzcz2k2e2k4uch.streamlit.app/",
    },
  },
  {
    id: "confidence-detection-llms",
    title: "Confidence Detection for LLMs",
    status: "research",
    description:
      "Research on estimating how confident an LLM's response is.",
    stack: ["Python", "Machine Learning", "NLP", "LLM Evaluation"],
    links: {},
  },
];