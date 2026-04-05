type MarkdownToken =
  | { type: "heading"; level: 1 | 2 | 3; text: string }
  | { type: "paragraph"; text: string }
  | { type: "code"; language: string; code: string }

type InlineToken =
  | { type: "text"; value: string }
  | { type: "strong"; value: string }
  | { type: "em"; value: string }
  | { type: "link"; label: string; href: string }

const inlineRegex =
  /(\*\*[^*]+\*\*)|(\*[^*]+\*)|(\[[^\]]+\]\((https?:\/\/[^\s)]+)\))/g

function normalizeNewlines(input: string) {
  return input.replace(/\r\n/g, "\n")
}

export function parseMarkdownBlocks(input: string): MarkdownToken[] {
  const content = normalizeNewlines(input)
  const lines = content.split("\n")
  const tokens: MarkdownToken[] = []

  let i = 0

  while (i < lines.length) {
    const line = lines[i]?.trim() || ""

    if (!line) {
      i += 1
      continue
    }

    if (line.startsWith("```")) {
      const language = line.replace(/^```/, "").trim()
      const codeLines: string[] = []
      i += 1

      while (i < lines.length && !(lines[i] || "").trim().startsWith("```")) {
        codeLines.push(lines[i] || "")
        i += 1
      }

      if (i < lines.length) {
        i += 1
      }

      tokens.push({
        type: "code",
        language,
        code: codeLines.join("\n"),
      })
      continue
    }

    const headingMatch = /^(#{1,3})\s+(.+)$/.exec(line)
    if (headingMatch) {
      const level = headingMatch[1].length as 1 | 2 | 3
      const text = headingMatch[2].trim()
      tokens.push({ type: "heading", level, text })
      i += 1
      continue
    }

    const paragraphLines: string[] = [line]
    i += 1

    while (i < lines.length) {
      const nextLine = lines[i] || ""
      const nextTrim = nextLine.trim()

      if (!nextTrim) {
        break
      }

      if (nextTrim.startsWith("```") || /^(#{1,3})\s+/.test(nextTrim)) {
        break
      }

      paragraphLines.push(nextTrim)
      i += 1
    }

    tokens.push({
      type: "paragraph",
      text: paragraphLines.join(" "),
    })
  }

  return tokens
}

export function parseMarkdownInline(input: string): InlineToken[] {
  const tokens: InlineToken[] = []
  let lastIndex = 0

  for (const match of input.matchAll(inlineRegex)) {
    const index = match.index ?? 0

    if (index > lastIndex) {
      tokens.push({
        type: "text",
        value: input.slice(lastIndex, index),
      })
    }

    const raw = match[0]

    if (raw.startsWith("**") && raw.endsWith("**")) {
      tokens.push({
        type: "strong",
        value: raw.slice(2, -2),
      })
    } else if (raw.startsWith("*") && raw.endsWith("*")) {
      tokens.push({
        type: "em",
        value: raw.slice(1, -1),
      })
    } else if (raw.startsWith("[") && raw.includes("](")) {
      const linkMatch = /^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/.exec(raw)
      if (linkMatch) {
        tokens.push({
          type: "link",
          label: linkMatch[1],
          href: linkMatch[2],
        })
      } else {
        tokens.push({
          type: "text",
          value: raw,
        })
      }
    }

    lastIndex = index + raw.length
  }

  if (lastIndex < input.length) {
    tokens.push({
      type: "text",
      value: input.slice(lastIndex),
    })
  }

  return tokens
}

export function stripMarkdown(input: string) {
  return input
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim()
}

export type { InlineToken, MarkdownToken }
