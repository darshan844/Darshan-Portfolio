import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/icons/social";
import { ProjectImage } from "@/components/projects/project-image";
import { projects, getProject } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.description,
    openGraph: { title: project.title, description: project.description },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const sections = [
    { title: "Overview", content: project.overview },
    { title: "Architecture", content: project.architecture },
    { title: "Problem Statement", content: project.problem },
    { title: "Implementation", content: project.implementation },
    { title: "Interesting Challenges", items: project.challenges },
    { title: "Engineering Decisions", items: project.engineeringDecisions },
    { title: "Lessons Learned", items: project.lessonsLearned },
    { title: "Future Improvements", items: project.futureImprovements },
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-4xl px-6">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-secondary hover:text-accent transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" /> Back to projects
        </Link>

        <ProjectImage
          src={project.image}
          alt={project.title}
          priority
          className="aspect-[21/9] mb-12"
        />

        <p className="text-sm text-accent">{project.tagline}</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-primary">{project.title}</h1>

        <div className="mt-6 flex flex-wrap gap-3">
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

        <div className="mt-8 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <Badge key={tech} variant="accent">{tech}</Badge>
          ))}
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-4">
          {project.metrics.map((m) => (
            <div key={m.label} className="rounded-[18px] border border-border bg-card p-5 text-center">
              <p className="text-2xl font-semibold text-primary">{m.value}</p>
              <p className="mt-1 text-xs text-secondary">{m.label}</p>
            </div>
          ))}
        </div>

        <Separator className="my-16" />

        <div className="space-y-16">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-2xl font-semibold text-primary mb-4">{section.title}</h2>
              {section.content && (
                <p className="text-secondary leading-relaxed">{section.content}</p>
              )}
              {section.items && (
                <ul className="space-y-3">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-secondary">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section>
            <h2 className="text-2xl font-semibold text-primary mb-4">Solution</h2>
            <p className="text-secondary leading-relaxed">{project.solution}</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-primary mb-4">Results</h2>
            <ul className="space-y-3">
              {project.results.map((r) => (
                <li key={r} className="flex items-start gap-3 text-secondary">
                  <span className="text-accent">→</span> {r}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-primary mb-4">Architecture Diagram</h2>
            <div className="rounded-[18px] border border-dashed border-border bg-card/50 p-16 text-center">
              <p className="text-secondary text-sm">Architecture diagram placeholder</p>
              <p className="mt-2 text-xs text-secondary/60">
                {project.title} — system architecture overview
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-primary mb-4">Screenshots</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {(project.screenshots ?? [project.image]).map((src, n) => (
                <div
                  key={src}
                  className="relative aspect-video overflow-hidden rounded-[18px] border border-border bg-card"
                >
                  <Image
                    src={src}
                    alt={`${project.title} screenshot ${n + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
