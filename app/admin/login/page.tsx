import type { Metadata } from "next"

import { AdminLoginForm } from "@/components/site/admin-login-form"
import { Badge } from "@/components/ui/badge"
import { HyperText } from "@/components/ui/hyper-text"

export const metadata: Metadata = {
  title: "Admin Login | Fenine Network",
  description: "Sign in to Fenine admin publishing panel.",
}

export default function AdminLoginPage() {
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
          Admin Sign In
        </HyperText>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Sign in using your authorized admin account to access publishing
          tools.
        </p>

        <div className="mt-8 border border-border/80 bg-background p-4 sm:p-6">
          <AdminLoginForm />
        </div>
      </section>
    </main>
  )
}
