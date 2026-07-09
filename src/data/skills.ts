import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    name: "Languages",
    skills: [
      { name: "Python", level: 95 },
      { name: "Java", level: 85 },
      { name: "Go", level: 75 },
      { name: "JavaScript", level: 88 },
      { name: "TypeScript", level: 90 },
      { name: "SQL", level: 88 },
      { name: "C++", level: 72 },
    ],
  },
  {
    name: "Frameworks",
    skills: [
      { name: "FastAPI", level: 92 },
      { name: "React", level: 90 },
      { name: "Next.js", level: 88 },
      { name: "Node.js", level: 82 },
      { name: "Express", level: 80 },
      { name: "TensorFlow", level: 85 },
      { name: "PyTorch", level: 88 },
      { name: "LangChain", level: 90 },
      { name: "LlamaIndex", level: 85 },
      { name: "AutoGen", level: 82 },
      { name: "LangGraph", level: 84 },
    ],
  },
  {
    name: "Cloud",
    skills: [
      { name: "AWS", level: 88 },
      { name: "Azure", level: 78 },
      { name: "GCP", level: 85 },
      { name: "Docker", level: 90 },
      { name: "GitHub Actions", level: 88 },
      { name: "CI/CD", level: 90 },
      { name: "Vertex AI", level: 86 },
    ],
  },
  {
    name: "Databases",
    skills: [
      { name: "PostgreSQL", level: 88 },
      { name: "MongoDB", level: 82 },
      { name: "Redis", level: 80 },
      { name: "DynamoDB", level: 75 },
      { name: "Kafka", level: 78 },
    ],
  },
  {
    name: "Tools",
    skills: [
      { name: "Git", level: 92 },
      { name: "Linux", level: 85 },
      { name: "REST APIs", level: 92 },
      { name: "Microservices", level: 86 },
      { name: "RAG", level: 92 },
      { name: "Vector Search", level: 88 },
      { name: "FAISS", level: 85 },
    ],
  },
];
