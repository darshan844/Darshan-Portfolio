"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { achievements } from "@/data/achievements";
import { SectionHeading } from "@/components/ui/section-heading";

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Achievements"
          title="Recognition & milestones"
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {achievements.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group rounded-[18px] border border-border bg-card p-8 transition-all duration-300 hover:border-accent/20"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-accent/10">
                  <Award className="h-5 w-5 text-accent" />
                </div>
                <span className="text-xs text-secondary">{item.year}</span>
              </div>
              <h3 className="text-lg font-medium text-primary">{item.title}</h3>
              <p className="mt-1 text-sm text-accent">{item.issuer}</p>
              <p className="mt-3 text-sm text-secondary leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
