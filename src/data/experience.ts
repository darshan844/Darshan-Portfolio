import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    company: "Tech Mahindra",
    role: "Associate Software Engineer",
    period: "Feb 2024 — Jul 2024",
    location: "Pune, India",
    description:
      "This is where I really fell in love with applied AI. I worked on a multi-agent system that read through telecom fault records and helped engineers make sense of them faster turning a slow, manual triage process into something that mostly ran on its own.",
    highlights: [
      "Built an ML-powered multi-agent system that read 500+ telecom fault records and handled the analysis, severity classification, and resolution steps cutting manual triage for the engineering team by about 40%",
      "Used Google Gemini LLMs for intent detection and structured output, and kept iterating on evaluation each sprint until fault categorization accuracy climbed from 78% to 92%",
      "Orchestrated the whole thing with AutoGen and FastAPI microservices on GCP Cloud Run, with monitoring baked in which brought incident investigation time down from 15 minutes to under 8",
      "Set up RAG pipelines with Vertex AI embeddings and FAISS, validated outputs with Pydantic, and added privacy controls for sensitive operational data, trimming retrieval latency from 2.2s to 1.2s in production",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Pydantic",
      "AutoGen",
      "Google Gemini",
      "LlamaIndex",
      "Vertex AI",
      "GCP",
      "FAISS",
      "RAG",
      "Docker",
    ],
    metrics: [
      { label: "Manual Triage Reduced", value: "40%" },
      { label: "Categorization Accuracy", value: "78% → 92%" },
      { label: "Incident Investigation", value: "15 → 8 min" },
      { label: "Retrieval Latency", value: "2.2s → 1.2s" },
    ],
  },
  {
    company: "Elite Softwares",
    role: "Software Developer",
    period: "Jul 2021 — Feb 2024",
    location: "Pune, India",
    description:
      "My first real engineering home. Over almost three years I helped build and grow an enterprise analytics and workflow-automation platform that dozens of clients actually depended on day to day, and I got to touch just about every layer of it frontend, backend, database, and deployment.",
    highlights: [
      "Helped build an enterprise data analytics and workflow automation platform used by 50+ clients across 15+ modules, getting the right numbers in front of business stakeholders and cutting client reporting cycles by 35%",
      "Wired up third-party integrations (SMS, email, payments) and automated invoicing, which cut manual outreach by 40% and saved teams 10+ hours a week",
      "Designed a multi-tenant system on PostgreSQL with RBAC and indexed query optimization after digging into production bottlenecks, average query time dropped 55% and it comfortably scaled to 50+ concurrent tenants",
      "Refactored the React frontend with code-splitting, lazy loading, and memoization, improving page-load performance by 45% on our busiest modules",
      "Built Dockerized CI/CD pipelines with GitHub Actions that took deployments from a 3-hour ordeal down to under 20 minutes, while cutting failed deployments by 60%",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "REST APIs",
      "RBAC",
      "ETL",
      "CI/CD",
      "Docker",
      "Git",
    ],
    metrics: [
      { label: "Clients Served", value: "50+" },
      { label: "Query Time Reduced", value: "55%" },
      { label: "Deploy Time", value: "3h → 20m" },
      { label: "Failed Deploys", value: "-60%" },
    ],
  },
];
