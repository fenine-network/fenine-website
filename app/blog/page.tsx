import type { Metadata } from "next"
import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { HyperText } from "@/components/ui/hyper-text"
import { getApprovedBlogPosts } from "@/lib/airtable"

export const metadata: Metadata = {
  title: "Blog | Fenine Network",
  description: "Read approved community blog posts published from Airtable.",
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

export default async function BlogPage() {
  let posts: Awaited<ReturnType<typeof getApprovedBlogPosts>> = []

  try {
    posts = await getApprovedBlogPosts(40)
  } catch (error) {
    console.warn("[blog:page] fallback to empty posts", {
      message: error instanceof Error ? error.message : "unknown error",
    })
  }

  return (
    <main>
      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <Badge variant="outline">BLOG</Badge>
        <HyperText
          as="h1"
          startOnView
          preserveCase
          duration={900}
          className="mt-4 max-w-4xl py-0 text-3xl font-semibold tracking-wide text-foreground md:text-5xl"
        >
          FENINE COMMUNITY BLOG
        </HyperText>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Explore ideas, updates, and deep dives from the team building the
          capital markets for Fenine. From product launches to protocol trends,
          stay ahead of how Fenine is moving on-chain.
        </p>
      </section>

      <section className="border-y border-border/80 bg-muted/20">
        <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 py-10 sm:px-6 md:grid-cols-2">
          {posts.length > 0 ? (
            posts.map((post) => (
              <Card key={post.id} className="border-border/80">
                <CardHeader>
                  <CardTitle>{post.title}</CardTitle>
                  <CardDescription>
                    By {post.author} • {formatDate(post.publishedAt)}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {post.excerpt}
                  </p>
                  <div className="mt-4">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex h-8 items-center justify-center border border-border px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted"
                    >
                      Read Article
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="border-border/80 md:col-span-2">
              <CardHeader>
                <CardTitle>No approved posts yet</CardTitle>
                <CardDescription>
                  Connect Airtable and mark a post as published to show it here.
                </CardDescription>
              </CardHeader>
            </Card>
          )}
        </div>
      </section>
    </main>
  )
}
