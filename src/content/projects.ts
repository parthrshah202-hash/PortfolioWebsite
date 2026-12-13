import { Project } from "@/types/content";

export const projects: Project[] = [
  {
    id: "auto-schema-pipeline",
    title: "Auto Schema Pipeline",
    status: "live",
    description:
      "Upload a CSV and get a PostgreSQL table and AI-generated SQL insights.",
    highlight: "Infers column types; tested on datasets of 50,000+ rows",
    stack: ["Python", "PostgreSQL", "Gemini API", "Streamlit"],
    thumbnail: "/images/projects/auto-schema-dashboard.png",
    videoUrl: "/videos/auto-schema-pipeline.mp4",
    links: {
      repo: "https://github.com/parthrshah202-hash/auto-schema-pipeline",
      demo: "https://auto-schema-pipeline.streamlit.app/",
    },
  },
  {
    id: "synapsesync",
    title: "SynapseSync",
    status: "live",
    description:
      "Turns study notes into structured Notion tracker entries.",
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
    id: "finflow",
    title: "FinFlow",
    status: "in-progress",
    description:
      "Maps differing financial export formats into one common schema.",
    highlight: "pgvector column mapping with confidence scoring",
    stack: ["Python", "FastAPI", "PostgreSQL", "pgvector", "Sentence Transformers"],
    links: {},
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
