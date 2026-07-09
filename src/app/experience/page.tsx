import type { Metadata } from "next";
import { experiences } from "@/data/experience";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Experience",
  description: "Professional experience of Darshan Deshmukh — AI engineering, full-stack development, and cloud systems.",
};

export default function ExperiencePage() {
  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-4xl px-6">
        <p className="mb-3 text-sm font-medium tracking-widest text-accent uppercase">Experience</p>
        <h1 className="text-4xl font-semibold tracking-tight text-primary md:text-5xl">
          Professional journey
        </h1>
        <p className="mt-4 max-w-2xl text-secondary leading-relaxed">
          Building production AI systems and scalable software across enterprise and startup environments.
        </p>

        <div className="relative mt-16">
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-border" />

          <div className="space-y-16">
            {experiences.map((exp) => (
              <div key={exp.company} className="relative pl-16">
                <div className="absolute left-[15px] top-1 h-[10px] w-[10px] rounded-full border-2 border-accent bg-background" />

                <div className="rounded-[18px] border border-border bg-card p-8">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h2 className="text-xl font-medium text-primary">{exp.role}</h2>
                      <p className="text-accent">{exp.company}</p>
                    </div>
                    <div className="text-sm text-secondary">
                      <p>{exp.period}</p>
                      <p>{exp.location}</p>
                    </div>
                  </div>

                  <p className="mt-4 text-secondary leading-relaxed">{exp.description}</p>

                  <ul className="mt-6 space-y-3">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3 text-sm text-secondary">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 grid gap-4 grid-cols-2 sm:grid-cols-4">
                    {exp.metrics.map((m) => (
                      <div key={m.label} className="text-center rounded-[12px] border border-border p-4">
                        <p className="text-2xl font-semibold text-primary">{m.value}</p>
                        <p className="mt-1 text-xs text-secondary">{m.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
