"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { RotatingTitles } from "@/components/hero/rotating-titles";
import { MagneticButton } from "@/components/ui/magnetic-button";

export function HeroSection() {
  return (
    <section id="about" className="relative pt-16 pb-14">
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
            className="mx-auto w-full max-w-[17rem] lg:max-w-[21rem]"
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
      </div>
    </section>
  );
}
