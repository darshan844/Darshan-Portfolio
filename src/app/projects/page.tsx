import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/icons/social";
import { ProjectImage } from "@/components/projects/project-image";
import { projects } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected projects by Darshan Deshmukh — AI systems, data warehouses, and edge computing.",
};

export default function ProjectsPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-3 text-sm font-medium tracking-widest text-accent uppercase">Projects</p>
        <h1 className="text-4xl font-semibold tracking-tight text-primary md:text-5xl">
          Engineering work
        </h1>
        <p className="mt-4 max-w-2xl text-secondary leading-relaxed">
          Production systems spanning data engineering, AI voice agents, and edge-native computer vision.
        </p>

        <div className="mt-16 space-y-20">
          {projects.map((project) => (
            <article key={project.slug} className="group">
              <div className="grid gap-10 lg:grid-cols-5">
                <Link href={`/projects/${project.slug}`} className="lg:col-span-2 block group">
                  <ProjectImage src={project.image} alt={project.title} />
                </Link>
                <div className="lg:col-span-3">
                  <p className="text-sm text-accent">{project.tagline}</p>
                  <h2 className="mt-2 text-2xl font-semibold text-primary">
                    <Link href={`/projects/${project.slug}`} className="hover:text-accent transition-colors">
                      {project.title}
                    </Link>
                  </h2>
                  <p className="mt-4 text-secondary leading-relaxed">{project.description}</p>

                  <div className="mt-4 rounded-[18px] border border-border bg-card/50 p-5">
                    <p className="text-xs font-medium tracking-widest text-secondary uppercase mb-2">Problem</p>
                    <p className="text-sm text-secondary">{project.problem}</p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="accent">{tech}</Badge>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button size="sm" asChild>
                      <Link href={`/projects/${project.slug}`}>
                        Case Study <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                    {project.github && (
                      <Button variant="outline" size="sm" asChild>
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <GitHubIcon className="h-3.5 w-3.5" /> GitHub
                        </a>
                      </Button>
                    )}
                    {project.live && (
                      <Button variant="outline" size="sm" asChild>
                        <a href={project.live} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
