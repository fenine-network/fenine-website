import { headers } from "next/headers"
import { redirect } from "next/navigation"
import type { Metadata } from "next"

import { AdminBlogPublishForm } from "@/components/site/admin-blog-publish-form"
import { Badge } from "@/components/ui/badge"
import { HyperText } from "@/components/ui/hyper-text"
import { isAdminEmail } from "@/lib/admin-access"
import { auth } from "@/lib/auth"

export const metadata: Metadata = {
  title: "Admin Blog | Fenine Network",
  description: "Admin-only publishing panel for Fenine blog.",
}

export default async function AdminBlogPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session?.user) {
    redirect("/admin/login")
  }

  if (!isAdminEmail(session.user.email)) {
    redirect("/admin/login")
  }

  return (
    <main>
      <section className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 md:py-20">
        <Badge variant="outline">ADMIN</Badge>
        <HyperText
          as="h1"
          startOnView
          preserveCase
          duration={900}
          className="mt-4 max-w-3xl py-0 text-3xl font-semibold tracking-wide text-foreground md:text-5xl"
        >
          Publish Blog Post
        </HyperText>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          This page is admin-only. Published posts are written directly to
          Airtable with approved status.
        </p>

        <div className="mt-8 border border-border/80 bg-background p-4 sm:p-6">
          <AdminBlogPublishForm adminEmail={session.user.email} />
        </div>
      </section>
    </main>
  )
}
