import { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ArrowUpRight, Calendar, Clock, PenLine } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { PageHero } from "@/components/marketing/PageHero";
import { EmptyState } from "@/components/marketing/EmptyState";

export const metadata: Metadata = {
  title: "Blog",
  description: "Artigos e insights sobre desenvolvimento web, sistemas e tecnologia para negócios.",
};

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
    include: { author: { select: { name: true } } },
  });

  return (
    <>
      <PageHero
        label="Blog"
        title="Insights e"
        highlight="aprendizados"
        description="Compartilho experiência em desenvolvimento web, sistemas e tecnologia para negócios."
      />

      {/* Blog Posts Grid */}
      <section className="relative section-padding">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {posts.length === 0 ? (
            <EmptyState
              icon={PenLine}
              title="Em breve"
              description="Estou preparando artigos sobre desenvolvimento web, sistemas e tecnologia para negócios. Fique ligado!"
            />
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, i) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="card group animate-fade-in"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {/* Post Image Placeholder */}
                  <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-xl bg-[var(--color-bg-elevated)]">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-7xl font-extrabold text-[var(--color-accent-primary)] opacity-20 transition-opacity group-hover:opacity-40">
                        {post.title.charAt(0)}
                      </span>
                    </div>
                    {post.featured && (
                      <div className="absolute top-4 left-4">
                        <span className="badge badge-accent">Destaque</span>
                      </div>
                    )}
                  </div>

                  {/* Post Meta */}
                  <div className="mb-4 flex items-center gap-4">
                    {post.tags && (
                      <div className="flex flex-wrap gap-2">
                        {(() => {
                          try {
                            const tags = JSON.parse(post.tags);
                            if (!Array.isArray(tags)) return null;
                            return tags.slice(0, 2).map((tag: string) => (
                              <span key={tag} className="badge">
                                {tag}
                              </span>
                            ));
                          } catch {
                            return null;
                          }
                        })()}
                      </div>
                    )}
                  </div>

                  {/* Post Title */}
                  <h2 className="text-xl font-medium text-[var(--color-text-primary)] transition-colors group-hover:text-[var(--color-accent-primary)]">
                    {post.title}
                  </h2>

                  {/* Post Excerpt */}
                  {post.excerpt && (
                    <p className="mt-3 text-sm text-[var(--color-text-secondary)] line-clamp-2">
                      {post.excerpt}
                    </p>
                  )}

                  {/* Post Footer */}
                  <div className="mt-6 flex items-center justify-between border-t border-[var(--color-border-subtle)] pt-4">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1.5 text-xs text-[var(--color-text-tertiary)]">
                        <Calendar className="h-3.5 w-3.5" />
                        {post.publishedAt
                          ? formatDate(post.publishedAt)
                          : formatDate(post.createdAt)}
                      </span>
                      <span className="flex items-center gap-1.5 text-xs text-[var(--color-text-tertiary)]">
                        <Clock className="h-3.5 w-3.5" />
                        {Math.ceil((post.content?.length || 0) / 1000)} min
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[var(--color-accent-primary)] transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
