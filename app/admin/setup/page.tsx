import { headers } from "next/headers"
import { redirect } from "next/navigation"
import type { Metadata } from "next"

import { AdminSetupForm } from "@/components/site/admin-setup-form"
import { Badge } from "@/components/ui/badge"
import { HyperText } from "@/components/ui/hyper-text"
import { auth } from "@/lib/auth"

export const metadata: Metadata = {
  title: "Admin Setup | Fenine Network",
  description: "Create initial admin account.",
}

export default async function AdminSetupPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (session?.user) {
    redirect("/admin/blog")
  }

  return (
    <main>
      <section className="mx-auto w-full max-w-2xl px-4 py-14 sm:px-6 md:py-20">
        <Badge variant="outline">ADMIN</Badge>
        <HyperText
          as="h1"
          startOnView
          preserveCase
          duration={900}
          className="mt-4 max-w-3xl py-0 text-3xl font-semibold tracking-wide text-foreground md:text-5xl"
        >
          Create Admin Account
        </HyperText>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Register using an email listed in `ADMIN_EMAILS`.
        </p>

        <div className="mt-8 border border-border/80 bg-background p-4 sm:p-6">
          <AdminSetupForm />
        </div>
      </section>
    </main>
  )
}
