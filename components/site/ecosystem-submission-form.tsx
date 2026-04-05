"use client"

import { FormEvent, useState } from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const fieldClassName =
  "w-full border border-border bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring"

type FormState = {
  name: string
  category: string
  description: string
  website: string
  tags: string
  email: string
}

const initialState: FormState = {
  name: "",
  category: "",
  description: "",
  website: "",
  tags: "",
  email: "",
}

export function EcosystemSubmissionForm() {
  const [form, setForm] = useState<FormState>(initialState)
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({
      ...current,
      [key]: value,
    }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)
    setMessage(null)
    setError(null)

    try {
      const response = await fetch("/api/ecosystem", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      })

      const payload = (await response.json().catch(() => null)) as {
        message?: string
        error?: string
      } | null

      if (!response.ok) {
        throw new Error(payload?.error || "Failed to submit project.")
      }

      setMessage(payload?.message || "Project submitted for approval.")
      setForm(initialState)
    } catch (submitError) {
      const nextError =
        submitError instanceof Error
          ? submitError.message
          : "Failed to submit project."

      setError(nextError)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-1.5">
          <span className="text-xs text-muted-foreground">Project Name</span>
          <input
            required
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            className={fieldClassName}
            placeholder="Fenine Tooling"
            maxLength={160}
          />
        </label>

        <label className="space-y-1.5">
          <span className="text-xs text-muted-foreground">Category</span>
          <input
            required
            value={form.category}
            onChange={(event) => updateField("category", event.target.value)}
            className={fieldClassName}
            placeholder="Tools"
            maxLength={80}
          />
        </label>
      </div>

      <label className="space-y-1.5">
        <span className="text-xs text-muted-foreground">Website</span>
        <input
          required
          type="url"
          value={form.website}
          onChange={(event) => updateField("website", event.target.value)}
          className={fieldClassName}
          placeholder="https://example.com"
          maxLength={2048}
        />
      </label>

      <label className="space-y-1.5">
        <span className="text-xs text-muted-foreground">
          Tags (comma separated)
        </span>
        <input
          value={form.tags}
          onChange={(event) => updateField("tags", event.target.value)}
          className={fieldClassName}
          placeholder="Explorer, Analytics"
          maxLength={500}
        />
      </label>

      <label className="space-y-1.5">
        <span className="text-xs text-muted-foreground">Description</span>
        <textarea
          required
          value={form.description}
          onChange={(event) => updateField("description", event.target.value)}
          className={cn(fieldClassName, "min-h-32 resize-y")}
          placeholder="Tell us about your project"
          maxLength={5000}
        />
      </label>

      <label className="space-y-1.5">
        <span className="text-xs text-muted-foreground">Contact Email</span>
        <input
          required
          type="email"
          value={form.email}
          onChange={(event) => updateField("email", event.target.value)}
          className={fieldClassName}
          placeholder="team@example.com"
          maxLength={254}
        />
      </label>

      <div className="flex items-center gap-3">
        <Button type="submit" size="sm" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit Project"}
        </Button>
        {message ? <p className="text-xs text-emerald-600">{message}</p> : null}
        {error ? <p className="text-xs text-red-500">{error}</p> : null}
      </div>
    </form>
  )
}
