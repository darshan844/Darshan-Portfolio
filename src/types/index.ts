export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  screenshots?: string[];
  technologies: string[];
  github?: string;
  live?: string;
  featured: boolean;
  problem: string;
  solution: string;
  challenges: string[];
  results: string[];
  overview: string;
  architecture: string;
  implementation: string;
  engineeringDecisions: string[];
  metrics: { label: string; value: string }[];
  lessonsLearned: string[];
  futureImprovements: string[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  technologies: string[];
  metrics: { label: string; value: string }[];
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: string;
  tags: string[];
}

export interface SkillCategory {
  name: string;
  skills: { name: string; level: number }[];
}

export interface Achievement {
  title: string;
  issuer: string;
  year: string;
  description: string;
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  period: string;
  gpa?: string;
  coursework?: string[];
  highlights?: string[];
}
