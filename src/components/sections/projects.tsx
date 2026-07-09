"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/icons/social";
import { ProjectImage } from "@/components/projects/project-image";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function ProjectsSection() {
  const featured = projects.filter((p) => p.featured);

  return (
    <section id="projects" className="py-32 bg-secondary/20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Projects"
          title="Selected work"
          description="Production systems that solve real problems — from data warehouses to AI voice agents."
        />

        <div className="space-y-24">
          {featured.map((project, i) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="group"
            >
              <div className={`grid gap-10 lg:grid-cols-2 lg:items-center ${i % 2 === 1 ? "lg:[direction:rtl]" : ""}`}>
                <div className={i % 2 === 1 ? "lg:[direction:ltr]" : ""}>
                  <Link href={`/projects/${project.slug}`}>
                    <ProjectImage
                      src={project.image}
                      alt={project.title}
                      priority={i === 0}
                    />
                  </Link>
                </div>

                <div className={i % 2 === 1 ? "lg:[direction:ltr]" : ""}>
                  <p className="text-sm text-accent">{project.tagline}</p>
                  <h3 className="mt-2 text-2xl font-semibold text-primary md:text-3xl">
                    <Link href={`/projects/${project.slug}`} className="hover:text-accent transition-colors">
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-4 text-secondary leading-relaxed">{project.description}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <Badge key={tech} variant="accent">{tech}</Badge>
                    ))}
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    {project.results.map((result) => (
                      <p key={result} className="text-sm text-secondary">
                        <span className="mr-2 text-accent">→</span>
                        {result}
                      </p>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button variant="default" size="sm" asChild>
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
            </motion.article>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-accent transition-colors hover:text-hover-accent"
          >
            View all projects <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
