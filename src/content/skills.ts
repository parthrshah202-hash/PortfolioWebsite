import { SkillGroup } from "@/types/content";

export const skills: SkillGroup[] = [
  {
    id: "languages",
    label: "Programming Languages",
    skills: [
      { name: "Python" },
      { name: "C++" },
      { name: "C" },
      { name: "SQL" },
      { name: "TypeScript" },
    ],
  },
  {
    id: "backend-databases",
    label: "Backend & Databases",
    skills: [
      { name: "FastAPI" },
      { name: "Express" },
      { name: "PostgreSQL" },
      { name: "pgvector" },
      { name: "Prisma" },
      { name: "REST APIs" },
    ],
  },
  {
    id: "data-engineering",
    label: "Data Engineering & Analytics",
    skills: [
      { name: "ETL/ELT Pipelines", globeLabel: "ETL/ELT" },
      { name: "Pandas" },
      { name: "Streamlit" },
    ],
  },
  {
    id: "ai-ml",
    label: "AI & Machine Learning",
    skills: [
      { name: "ML" },
      { name: "NLP" },
      { name: "Sentence Transformers", globeLabel: "Sentence Transf." },
    ],
  },
  {
    id: "tools-platforms",
    label: "Tools & Platforms",
    skills: [
      { name: "React" },
      { name: "Docker" },
      { name: "Git" },
      { name: "GitHub Actions", globeLabel: "GH Actions" },
    ],
  },
];
