"use client"

import { FormEvent, useState } from "react"
import { useRouter } from "next/navigation"

import { signIn, signUp } from "@/lib/auth-client"

import { Button } from "@/components/ui/button"

const fieldClassName =
  "w-full border border-border bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring"

export function AdminSetupForm() {
  const router = useRouter()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)
    setError(null)

    try {
      const signUpResult = await signUp.email({
        name,
        email,
        password,
      })

      if (signUpResult.error) {
        const message = signUpResult.error.message || "Sign up failed."

        if (!message.toLowerCase().includes("already")) {
          throw new Error(message)
        }
      }

      const signInResult = await signIn.email({
        email,
        password,
      })

      if (signInResult.error) {
        throw new Error(signInResult.error.message || "Sign in failed.")
      }

      router.push("/admin/blog")
      router.refresh()
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Failed to create admin account."
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <label className="space-y-1.5">
        <span className="text-xs text-muted-foreground">Name</span>
        <input
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          className={fieldClassName}
          placeholder="Fenine Admin"
          maxLength={120}
        />
      </label>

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
          minLength={8}
          placeholder="********"
        />
      </label>

      <div className="flex items-center gap-3">
        <Button type="submit" size="sm" disabled={submitting}>
          {submitting ? "Creating..." : "Create Admin"}
        </Button>
        {error ? <p className="text-xs text-red-500">{error}</p> : null}
      </div>
    </form>
  )
}
