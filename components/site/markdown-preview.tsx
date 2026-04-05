import Link from "next/link"

import {
  parseMarkdownBlocks,
  parseMarkdownInline,
  type InlineToken,
  type MarkdownToken,
} from "@/lib/markdown"

type MarkdownPreviewProps = {
  content: string
  className?: string
}

function renderInline(tokens: InlineToken[]) {
  return tokens.map((token, index) => {
    const key = `${token.type}-${index}`

    if (token.type === "text") {
      return <span key={key}>{token.value}</span>
    }

    if (token.type === "strong") {
      return <strong key={key}>{token.value}</strong>
    }

    if (token.type === "em") {
      return <em key={key}>{token.value}</em>
    }

    return (
      <a
        key={key}
        href={token.href}
        target="_blank"
        rel="noreferrer"
        className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
      >
        {token.label}
      </a>
    )
  })
}

function renderBlock(block: MarkdownToken, index: number) {
  const key = `${block.type}-${index}`

  if (block.type === "heading") {
    const inline = renderInline(parseMarkdownInline(block.text))

    if (block.level === 1) {
      return (
        <h1
          key={key}
          className="text-2xl font-semibold tracking-tight text-foreground"
        >
          {inline}
        </h1>
      )
    }

    if (block.level === 2) {
      return (
        <h2
          key={key}
          className="text-xl font-semibold tracking-tight text-foreground"
        >
          {inline}
        </h2>
      )
    }

    return (
      <h3
        key={key}
        className="text-lg font-semibold tracking-tight text-foreground"
      >
        {inline}
      </h3>
    )
  }

  if (block.type === "code") {
    return (
      <div
        key={key}
        className="overflow-hidden border border-border bg-muted/30"
      >
        <div className="flex items-center justify-between border-b border-border px-3 py-2 text-[11px] text-muted-foreground">
          <span>Code</span>
          <span>{block.language || "plain"}</span>
        </div>
        <pre className="overflow-x-auto p-3 text-xs leading-relaxed text-foreground">
          <code>{block.code}</code>
        </pre>
      </div>
    )
  }

  return (
    <p key={key} className="text-sm leading-relaxed text-foreground/90">
      {renderInline(parseMarkdownInline(block.text))}
    </p>
  )
}

export function MarkdownPreview({ content, className }: MarkdownPreviewProps) {
  const blocks = parseMarkdownBlocks(content)

  if (blocks.length === 0) {
    return (
      <div
        className={
          className ||
          "flex min-h-24 items-center justify-center border border-dashed border-border px-3 text-xs text-muted-foreground"
        }
      >
        Preview will appear here.
      </div>
    )
  }

  return (
    <div
      className={
        className ||
        "flex flex-col gap-4 border border-border bg-background p-4"
      }
    >
      {blocks.map((block, index) => renderBlock(block, index))}
    </div>
  )
}

export function MarkdownHelp() {
  return (
    <div className="text-[11px] leading-relaxed text-muted-foreground">
      Supports: headings (`#`, `##`, `###`), paragraph, `**bold**`, `*italic*`,
      links (`[label](https://...)`), and code block (
      <code className="rounded border border-border bg-muted/40 px-1 py-0.5 text-[10px]">
        ```js
      </code>
      ).
      <span className="ml-1">
        <Link href="/blog" className="underline underline-offset-4">
          See live blog style
        </Link>
      </span>
    </div>
  )
}
