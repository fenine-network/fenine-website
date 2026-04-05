"use client"

import { FormEvent, useState } from "react"
import { useRouter } from "next/navigation"

import { signIn } from "@/lib/auth-client"

import { Button } from "@/components/ui/button"

const fieldClassName =
  "w-full border border-border bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring"

export function AdminLoginForm() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)
    setError(null)

    try {
      const result = await signIn.email({
        email,
        password,
      })

      if (result.error) {
        throw new Error(result.error.message || "Sign in failed.")
      }

      router.push("/admin/blog")
      router.refresh()
    } catch (submitError) {
      setError(
        submitError instanceof Error ? submitError.message : "Sign in failed."
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <label className="space-y-1.5">
        <span className="text-xs text-muted-foreground">Email</span>
        <input
          required
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={fieldClassName}
          placeholder="admin@example.com"
        />
      </label>

      <label className="space-y-1.5">
        <span className="text-xs text-muted-foreground">Password</span>
        <input
          required
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className={fieldClassName}
          placeholder="********"
          minLength={8}
        />
      </label>

      <div className="flex items-center gap-3">
        <Button type="submit" size="sm" disabled={submitting}>
          {submitting ? "Signing in..." : "Sign In"}
        </Button>
        {error ? <p className="text-xs text-red-500">{error}</p> : null}
      </div>
    </form>
  )
}
