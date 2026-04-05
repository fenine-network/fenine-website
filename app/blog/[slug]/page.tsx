import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { MarkdownPreview } from "@/components/site/markdown-preview"
import { Badge } from "@/components/ui/badge"
import { getBlogPostBySlug } from "@/lib/airtable"

type BlogDetailPageProps = {
  params: Promise<{
    slug: string
  }>
}

function formatDate(value: string) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return "Unknown date"
  }

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getBlogPostBySlug(slug)

  if (!post) {
    return {
      title: "Post Not Found | Fenine Network",
    }
  }

  return {
    title: `${post.title} | Fenine Network`,
    description: post.excerpt,
  }
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params
  const post = await getBlogPostBySlug(slug)

  if (!post) {
    notFound()
  }

  return (
    <main>
      <article className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 md:py-20">
        <Badge variant="outline">BLOG</Badge>
        <h1 className="mt-4 text-3xl font-semibold tracking-wide text-foreground md:text-5xl">
          {post.title}
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          By {post.author} • {formatDate(post.publishedAt)}
        </p>

        <MarkdownPreview
          content={post.content || post.excerpt}
          className="mt-8 flex flex-col gap-4 border border-border bg-background p-4"
        />
      </article>
    </main>
  )
}
