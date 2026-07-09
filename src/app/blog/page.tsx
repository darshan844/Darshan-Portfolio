import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { getAllPosts } from "@/lib/mdx";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Blog",
  description: "Technical writing on AI engineering, RAG systems, FastAPI, and distributed systems.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-3xl px-6">
        <p className="mb-3 text-sm font-medium tracking-widest text-accent uppercase">Blog</p>
        <h1 className="text-4xl font-semibold tracking-tight text-primary md:text-5xl">
          Writing
        </h1>
        <p className="mt-4 text-secondary leading-relaxed">
          Thoughts on building production AI systems, backend engineering, and system design.
        </p>

        <div className="mt-16 space-y-8">
          {posts.map((post) => (
            <article key={post.slug} className="group">
              <Link
                href={`/blog/${post.slug}`}
                className="block rounded-[18px] border border-border bg-card p-8 transition-all hover:border-accent/30"
              >
                <div className="flex items-center gap-4 text-sm text-secondary">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {post.readingTime}
                  </span>
                </div>
                <h2 className="mt-3 text-xl font-medium text-primary group-hover:text-accent transition-colors">
                  {post.title}
                </h2>
                <p className="mt-2 text-secondary leading-relaxed">{post.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="accent">{tag}</Badge>
                  ))}
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-sm text-accent">
                  Read article <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
