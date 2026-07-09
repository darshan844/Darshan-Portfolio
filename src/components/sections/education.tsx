"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "@/data/education";
import { SectionHeading } from "@/components/ui/section-heading";

export function EducationSection() {
  return (
    <section id="education" className="py-32 bg-secondary/20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Education"
          title="Academic foundation"
        />

        <div className="relative">
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-border hidden md:block" />

          <div className="space-y-12">
            {education.map((edu, i) => (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative md:pl-16"
              >
                <div className="absolute left-0 top-1 hidden h-[10px] w-[10px] rounded-full border-2 border-accent bg-background md:block md:left-[15px]" />

                <div className="rounded-[18px] border border-border bg-card p-8">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-accent/10">
                      <GraduationCap className="h-6 w-6 text-accent" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-medium text-primary">{edu.institution}</h3>
                      <p className="text-accent">{edu.degree} in {edu.field}</p>
                      <p className="mt-1 text-sm text-secondary">{edu.period}</p>
                      {edu.gpa && (
                        <p className="mt-2 text-sm text-secondary">GPA: {edu.gpa}</p>
                      )}
                    </div>
                  </div>

                  {edu.coursework && (
                    <div className="mt-6">
                      <p className="mb-3 text-xs font-medium tracking-widest text-secondary uppercase">
                        Relevant Coursework
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((course) => (
                          <span
                            key={course}
                            className="rounded-full border border-border px-3 py-1 text-xs text-secondary"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {edu.highlights && (
                    <ul className="mt-6 space-y-2">
                      {edu.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-3 text-sm text-secondary">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
