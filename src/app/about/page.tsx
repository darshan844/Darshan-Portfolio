import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { education } from "@/data/education";
import { achievements } from "@/data/achievements";

export const metadata: Metadata = {
  title: "About",
  description: `Learn more about ${siteConfig.name} — AI Engineer, MS Computer Science student at University of Colorado Denver.`,
};

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-3xl px-6">
        <p className="mb-3 text-sm font-medium tracking-widest text-accent uppercase">About</p>
        <h1 className="text-4xl font-semibold tracking-tight text-primary md:text-5xl">
          {siteConfig.name}
        </h1>
        <p className="mt-2 text-lg text-accent">AI Engineer · Denver, Colorado</p>

        <div className="mt-12 space-y-6 text-secondary leading-relaxed">
          {siteConfig.about.summary.split("\n\n").map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="mt-16">
          <h2 className="text-2xl font-semibold text-primary mb-8">Education</h2>
          <div className="space-y-8">
            {education.map((edu) => (
              <div key={edu.institution} className="rounded-[18px] border border-border bg-card p-6">
                <h3 className="text-lg font-medium text-primary">{edu.institution}</h3>
                <p className="text-accent">{edu.degree} in {edu.field}</p>
                <p className="mt-1 text-sm text-secondary">{edu.period}</p>
                {edu.gpa && <p className="mt-2 text-sm text-secondary">GPA: {edu.gpa}</p>}
                {edu.highlights && (
                  <ul className="mt-4 space-y-2">
                    {edu.highlights.map((h) => (
                      <li key={h} className="text-sm text-secondary flex gap-2">
                        <span className="text-accent">→</span> {h}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-2xl font-semibold text-primary mb-8">Achievements</h2>
          <div className="space-y-6">
            {achievements.map((a) => (
              <div key={a.title} className="rounded-[18px] border border-border bg-card p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-primary">{a.title}</h3>
                  <span className="text-xs text-secondary">{a.year}</span>
                </div>
                <p className="mt-1 text-sm text-accent">{a.issuer}</p>
                <p className="mt-2 text-sm text-secondary">{a.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
