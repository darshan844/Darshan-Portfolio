"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { Search, FileText, Folder, Briefcase, Mail, Home, BookOpen } from "lucide-react";
import { siteConfig } from "@/data/site";
import { projects } from "@/data/projects";
import { Dialog, DialogContent } from "@/components/ui/dialog";

const pages = [
  { name: "Home", href: "/", icon: Home },
  { name: "Projects", href: "/projects", icon: Folder },
  { name: "Experience", href: "/experience", icon: Briefcase },
  { name: "Blog", href: "/blog", icon: BookOpen },
  { name: "Contact", href: "/contact", icon: Mail },
  { name: "About", href: "/about", icon: FileText },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const toggle = useCallback(() => setOpen((o) => !o), []);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        toggle();
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [toggle]);

  const navigate = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="overflow-hidden p-0 max-w-lg">
        <Command className="bg-card" label="Command palette">
          <div className="flex items-center border-b border-border px-4">
            <Search className="mr-2 h-4 w-4 text-secondary" />
            <Command.Input
              placeholder="Search pages, projects..."
              className="flex h-12 w-full bg-transparent text-sm text-primary outline-none placeholder:text-secondary"
            />
            <kbd className="hidden rounded border border-border px-2 py-0.5 text-xs text-secondary sm:inline">
              ESC
            </kbd>
          </div>
          <Command.List className="max-h-80 overflow-y-auto p-2">
            <Command.Empty className="py-6 text-center text-sm text-secondary">
              No results found.
            </Command.Empty>

            <Command.Group heading="Pages" className="text-xs text-secondary px-2 py-1.5">
              {pages.map((page) => (
                <Command.Item
                  key={page.href}
                  value={page.name}
                  onSelect={() => navigate(page.href)}
                  className="flex cursor-pointer items-center gap-3 rounded-[12px] px-3 py-2.5 text-sm text-primary aria-selected:bg-accent/10 aria-selected:text-accent"
                >
                  <page.icon className="h-4 w-4" />
                  {page.name}
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Projects" className="text-xs text-secondary px-2 py-1.5">
              {projects.map((project) => (
                <Command.Item
                  key={project.slug}
                  value={project.title}
                  onSelect={() => navigate(`/projects/${project.slug}`)}
                  className="flex cursor-pointer items-center gap-3 rounded-[12px] px-3 py-2.5 text-sm text-primary aria-selected:bg-accent/10 aria-selected:text-accent"
                >
                  <Folder className="h-4 w-4" />
                  {project.title}
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Links" className="text-xs text-secondary px-2 py-1.5">
              <Command.Item
                value="GitHub"
                onSelect={() => {
                  setOpen(false);
                  window.open(siteConfig.github, "_blank");
                }}
                className="flex cursor-pointer items-center gap-3 rounded-[12px] px-3 py-2.5 text-sm text-primary aria-selected:bg-accent/10 aria-selected:text-accent"
              >
                GitHub Profile
              </Command.Item>
              <Command.Item
                value="Resume"
                onSelect={() => {
                  setOpen(false);
                  window.open(siteConfig.resumeUrl, "_blank");
                }}
                className="flex cursor-pointer items-center gap-3 rounded-[12px] px-3 py-2.5 text-sm text-primary aria-selected:bg-accent/10 aria-selected:text-accent"
              >
                Download Resume
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
