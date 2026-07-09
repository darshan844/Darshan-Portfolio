"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/data/skills";
import { SectionHeading } from "@/components/ui/section-heading";

export function SkillsSection() {
  return (
    <section id="skills" className="py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Skills"
          title="Technical expertise"
          description="A toolkit honed through building production systems across AI, cloud, and full-stack engineering."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: "easeOut" }}
              whileHover={{ y: -4 }}
              className="group rounded-[18px] border border-border bg-card p-6 transition-colors duration-300 hover:border-accent/20 hover:shadow-lg hover:shadow-accent/5"
            >
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-secondary transition-colors duration-300 group-hover:text-primary">
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="rounded-full border border-border bg-secondary/20 px-3 py-1.5 text-sm text-secondary transition-all duration-200 hover:border-accent/30 hover:bg-accent/10 hover:text-primary"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
