"use client"

import { FormEvent, useRef, useState } from "react"

import {
  MarkdownHelp,
  MarkdownPreview,
} from "@/components/site/markdown-preview"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

const fieldClassName =
  "w-full border border-border bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring"

type AdminBlogPublishFormProps = {
  adminEmail: string
}

export function AdminBlogPublishForm({
  adminEmail,
}: AdminBlogPublishFormProps) {
  const contentRef = useRef<HTMLTextAreaElement | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const [content, setContent] = useState("")

  function applyToContent(transform: {
    value: string
    selectionStart: number
    selectionEnd: number
  }) {
    setContent(transform.value)

    requestAnimationFrame(() => {
      const textarea = contentRef.current
      if (!textarea) {
        return
      }

      textarea.focus()
      textarea.setSelectionRange(
        transform.selectionStart,
        transform.selectionEnd
      )
    })
  }

  function wrapSelection(prefix: string, suffix: string, fallbackText: string) {
    const textarea = contentRef.current
    if (!textarea) {
      return
    }

    const selectionStart = textarea.selectionStart
    const selectionEnd = textarea.selectionEnd
    const selected = content.slice(selectionStart, selectionEnd)
    const inner = selected || fallbackText
    const replacement = `${prefix}${inner}${suffix}`
    const value =
      content.slice(0, selectionStart) +
      replacement +
      content.slice(selectionEnd)

    const cursorStart = selectionStart + prefix.length
    const cursorEnd = cursorStart + inner.length

    applyToContent({
      value,
      selectionStart: cursorStart,
      selectionEnd: cursorEnd,
    })
  }

  function insertBlock(block: string, cursorOffset: number) {
    const textarea = contentRef.current
    if (!textarea) {
      return
    }

    const selectionStart = textarea.selectionStart
    const selectionEnd = textarea.selectionEnd
    const value =
      content.slice(0, selectionStart) + block + content.slice(selectionEnd)
    const cursor = selectionStart + cursorOffset

    applyToContent({
      value,
      selectionStart: cursor,
      selectionEnd: cursor,
    })
  }

  function insertHeading() {
    wrapSelection("## ", "", "Heading")
  }

  function insertParagraph() {
    insertBlock("\n\nParagraph text\n\n", 2)
  }

  function insertCodeBlock() {
    const textarea = contentRef.current
    const selected =
      textarea && textarea.selectionEnd > textarea.selectionStart
        ? content.slice(textarea.selectionStart, textarea.selectionEnd)
        : "const value = 42;"

    const block = `\n\n\`\`\`ts\n${selected}\n\`\`\`\n\n`
    insertBlock(block, 7)
  }

  function insertLink() {
    wrapSelection("[", "](https://example.com)", "link label")
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formElement = event.currentTarget
    setSubmitting(true)
    setError(null)
    setMessage(null)

    const formData = new FormData(formElement)

    const payload = {
      title: formData.get("title"),
      author: formData.get("author"),
      excerpt: formData.get("excerpt"),
      content,
    }

    try {
      const response = await fetch("/api/admin/blog/publish", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      })

      const body = (await response.json().catch(() => null)) as {
        error?: string
        message?: string
      } | null

      if (!response.ok) {
        throw new Error(body?.error || "Failed to publish post")
      }

      setMessage(body?.message || "Post published to Airtable.")
      formElement.reset()
      setContent("")
    } catch (submitError) {
      const text =
        submitError instanceof Error ? submitError.message : "Failed to publish"
      setError(text)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form
      id="admin-blog-publish-form"
      onSubmit={handleSubmit}
      className="space-y-4"
      autoComplete="off"
    >
      <p className="text-xs text-muted-foreground">Signed in as {adminEmail}</p>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-1.5">
          <span className="text-xs text-muted-foreground">Title</span>
          <input
            required
            name="title"
            className={fieldClassName}
            placeholder="Fenine governance update"
            maxLength={160}
          />
        </label>

        <label className="space-y-1.5">
          <span className="text-xs text-muted-foreground">Author</span>
          <input
            required
            name="author"
            className={fieldClassName}
            placeholder="Fenine Team"
            maxLength={120}
          />
        </label>
      </div>

      <label className="space-y-1.5">
        <span className="text-xs text-muted-foreground">Excerpt</span>
        <textarea
          required
          name="excerpt"
          className={cn(fieldClassName, "min-h-24 resize-y")}
          placeholder="Short summary for listing"
          maxLength={800}
        />
      </label>

      <label className="space-y-1.5">
        <span className="text-xs text-muted-foreground">Content</span>
        <div className="border border-border bg-background">
          <Tabs defaultValue="write" className="gap-0">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border p-2">
              <div className="flex flex-wrap gap-2">
                <Button
                  size="xs"
                  variant="outline"
                  type="button"
                  onClick={insertHeading}
                >
                  Heading
                </Button>
                <Button
                  size="xs"
                  variant="outline"
                  type="button"
                  onClick={insertParagraph}
                >
                  Paragraph
                </Button>
                <Button
                  size="xs"
                  variant="outline"
                  type="button"
                  onClick={() => wrapSelection("**", "**", "bold")}
                >
                  Bold
                </Button>
                <Button
                  size="xs"
                  variant="outline"
                  type="button"
                  onClick={() => wrapSelection("*", "*", "italic")}
                >
                  Italic
                </Button>
                <Button
                  size="xs"
                  variant="outline"
                  type="button"
                  onClick={insertCodeBlock}
                >
                  Code Block
                </Button>
                <Button
                  size="xs"
                  variant="outline"
                  type="button"
                  onClick={insertLink}
                >
                  Link
                </Button>
              </div>

              <TabsList className="h-8 rounded-none border border-border bg-background p-0.5">
                <TabsTrigger
                  value="write"
                  className="h-7 rounded-none px-2 text-xs"
                >
                  Write
                </TabsTrigger>
                <TabsTrigger
                  value="preview"
                  className="h-7 rounded-none px-2 text-xs"
                >
                  Preview
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="write" className="mt-0">
              <textarea
                required
                ref={contentRef}
                name="content"
                value={content}
                onChange={(event) => setContent(event.target.value)}
                className={cn(
                  fieldClassName,
                  "min-h-64 resize-y border-0 px-3 py-3 focus-visible:ring-0"
                )}
                placeholder="Write the full content in markdown"
                maxLength={20000}
              />
            </TabsContent>

            <TabsContent value="preview" className="mt-0 p-3">
              <MarkdownPreview
                content={content}
                className="flex min-h-64 flex-col gap-4 border border-border bg-background p-4"
              />
            </TabsContent>
          </Tabs>
        </div>
        <MarkdownHelp />
      </label>

      <div className="flex items-center gap-3">
        <Button type="submit" size="sm" disabled={submitting}>
          {submitting ? "Publishing..." : "Publish"}
        </Button>

        {error ? <p className="text-xs text-red-500">{error}</p> : null}
        {message ? <p className="text-xs text-emerald-600">{message}</p> : null}
      </div>
    </form>
  )
}
