"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, FileDown, Mail, Check } from "lucide-react";
import { siteConfig } from "@/data/site";
import { RotatingTitles } from "@/components/hero/rotating-titles";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { SectionHeading } from "@/components/ui/section-heading";

const expertise = [
  "AI & Machine Learning",
  "LLM Applications",
  "RAG Systems",
  "Full-Stack Development",
  "Python",
  "FastAPI",
  "React & Next.js",
  "TypeScript",
  "AWS & GCP",
  "Docker",
  "PostgreSQL",
  "CI/CD & DevOps",
];

const technologies = [
  "Python",
  "TypeScript",
  "React",
  "Next.js",
  "FastAPI",
  "Node.js",
  "PostgreSQL",
  "Docker",
  "AWS",
  "GCP",
  "LangChain",
  "Vertex AI",
  "FAISS",
  "Git",
  "Linux",
];

export function HeroSection() {
  return (
    <section id="about" className="relative pt-28 pb-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(79,140,255,0.06),transparent_60%)]" />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Intro row — text + photo */}
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-12 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="mb-4 text-secondary">{siteConfig.hero.greeting}</p>
            <h1 className="text-5xl font-semibold tracking-tight text-primary md:text-6xl lg:text-7xl">
              {siteConfig.name}
            </h1>
            <div className="mt-4">
              <RotatingTitles />
            </div>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-secondary">
              {siteConfig.hero.intro}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <MagneticButton asChild>
                <Link href="/projects">
                  View Projects <ArrowRight className="h-4 w-4" />
                </Link>
              </MagneticButton>
              <MagneticButton variant="outline" asChild>
                <a href={siteConfig.resumeUrl} download>
                  <FileDown className="h-4 w-4" /> Download Resume
                </a>
              </MagneticButton>
              <MagneticButton variant="ghost" asChild>
                <Link href="/contact">
                  <Mail className="h-4 w-4" /> Contact Me
                </Link>
              </MagneticButton>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto w-full max-w-sm lg:max-w-md"
          >
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              className="group overflow-hidden rounded-[18px] border border-border bg-card shadow-lg shadow-black/5 transition-colors duration-300 hover:border-accent/20"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src="/darshan.png"
                  alt="Darshan Deshmukh"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  priority
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-primary">Darshan Deshmukh</h3>
                <div className="mt-2 space-y-0.5 text-sm text-secondary">
                  <p>AI Engineer</p>
                  <p>Software Engineer</p>
                  <p>Full-Stack Developer</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* About detail */}
        <div className="mt-28">
          <SectionHeading
            label="About Me"
            title="Building intelligence that scales"
            description="From research to production, I bridge the gap between AI theory and real-world impact."
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl space-y-6 leading-relaxed text-secondary"
          >
            {siteConfig.about.summary.split("\n\n").map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </motion.div>

          {/* Expertise */}
          <div className="mt-14">
            <h3 className="mb-6 text-sm font-medium uppercase tracking-widest text-accent">
              Expertise
            </h3>
            <ul className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {expertise.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-secondary">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10">
                    <Check className="h-3 w-3 text-accent" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Key Technologies */}
          <div className="mt-14">
            <h3 className="mb-6 text-sm font-medium uppercase tracking-widest text-accent">
              Key Technologies
            </h3>
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border bg-secondary/20 px-3 py-1.5 text-sm text-secondary transition-all duration-200 hover:border-accent/30 hover:bg-accent/10 hover:text-primary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
