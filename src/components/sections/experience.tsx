"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { experiences } from "@/data/experience";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Experience"
          title="Where I've built"
          description="Hands-on engineering across enterprise AI, full-stack development, and cloud infrastructure."
        />

        <div className="relative">
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-border hidden md:block" />

          <div className="space-y-16">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative md:pl-16"
              >
                <div className="absolute left-0 top-1 hidden h-[10px] w-[10px] rounded-full border-2 border-accent bg-background md:block md:left-[15px]" />

                <div className="rounded-[18px] border border-border bg-card p-8 transition-all duration-300 hover:border-accent/20">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-xl font-medium text-primary">{exp.role}</h3>
                      <p className="text-accent">{exp.company}</p>
                    </div>
                    <div className="text-sm text-secondary">
                      <p>{exp.period}</p>
                      <p>{exp.location}</p>
                    </div>
                  </div>

                  <p className="mt-4 text-secondary leading-relaxed">{exp.description}</p>

                  <ul className="mt-6 space-y-2">
                    {exp.highlights.slice(0, 3).map((h) => (
                      <li key={h} className="flex items-start gap-3 text-sm text-secondary">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-4">
                    {exp.metrics.map((m) => (
                      <div key={m.label} className="text-center">
                        <p className="text-2xl font-semibold text-primary">{m.value}</p>
                        <p className="text-xs text-secondary">{m.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.technologies.slice(0, 6).map((tech) => (
                      <Badge key={tech} variant="default">{tech}</Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/experience"
            className="inline-flex items-center gap-2 text-sm text-accent transition-colors hover:text-hover-accent"
          >
            View full experience <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
