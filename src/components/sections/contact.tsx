"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, FileDown, Copy, Check } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/social";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

// Get a free access key at https://web3forms.com (enter your email — no account needed).
const WEB3FORMS_ACCESS_KEY = "9bab7509-ca6e-4cdd-95af-99bf6d847278";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("from_name", "Portfolio Contact Form");
    formData.append("subject", `Portfolio message: ${formData.get("subject")}`);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
      } else {
        setError(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setError("Network error. Please try again or email me directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-32 bg-secondary/20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Contact"
          title="Let's build something"
          description="Open to AI engineering roles, research collaborations, and interesting projects."
        />

        <div className="grid gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex items-center gap-4">
              <button
                onClick={copyEmail}
                className="group flex items-center gap-3 rounded-[18px] border border-border bg-card px-6 py-4 transition-all hover:border-accent/30"
              >
                <Mail className="h-5 w-5 text-accent" />
                <span className="text-primary">{siteConfig.email}</span>
                {copied ? (
                  <Check className="h-4 w-4 text-accent" />
                ) : (
                  <Copy className="h-4 w-4 text-secondary opacity-0 transition-opacity group-hover:opacity-100" />
                )}
              </button>
            </div>

            <div className="flex items-center gap-3 text-secondary">
              <MapPin className="h-5 w-5 text-accent" />
              {siteConfig.location}
            </div>

            <div className="flex gap-3">
              <Button variant="outline" asChild>
                <a href={siteConfig.github} target="_blank" rel="noopener noreferrer">
                  <GitHubIcon className="h-4 w-4" /> GitHub
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer">
                  <LinkedInIcon className="h-4 w-4" /> LinkedIn
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a href={siteConfig.resumeUrl} download>
                  <FileDown className="h-4 w-4" /> Resume
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSubmit}
            className="rounded-[18px] border border-border bg-card p-8 space-y-5"
          >
            {submitted ? (
              <div className="py-12 text-center">
                <p className="text-lg text-primary">Message sent!</p>
                <p className="mt-2 text-secondary">I&apos;ll get back to you soon.</p>
              </div>
            ) : (
              <>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" name="name" required placeholder="Your name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" required placeholder="you@email.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" name="subject" required placeholder="What's this about?" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" name="message" required placeholder="Tell me about your project..." rows={5} />
                </div>
                {error && (
                  <p className="text-sm text-red-500">{error}</p>
                )}
                <Button type="submit" className="w-full" disabled={sending}>
                  {sending ? "Sending..." : "Send Message"}
                </Button>
              </>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
