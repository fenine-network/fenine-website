import { NextResponse } from "next/server"

import { clientIpFromHeaders, isAdminEmail } from "@/lib/admin-access"
import { auth } from "@/lib/auth"
import { isAirtableConfigured, publishBlogPost } from "@/lib/airtable"
import { applyRateLimit } from "@/lib/rate-limit"

type PublishPayload = {
  title?: unknown
  excerpt?: unknown
  content?: unknown
  author?: unknown
}

function asString(value: unknown) {
  return typeof value === "string" ? value.trim() : ""
}

export async function POST(request: Request) {
  if (!isAirtableConfigured("blog")) {
    return NextResponse.json(
      {
        error: "Airtable is not configured.",
      },
      { status: 503 }
    )
  }

  const session = await auth.api.getSession({
    headers: request.headers,
  })

  if (!session?.user) {
    return NextResponse.json(
      {
        error: "Unauthorized.",
      },
      { status: 401 }
    )
  }

  if (!isAdminEmail(session.user.email)) {
    return NextResponse.json(
      {
        error: "Forbidden.",
      },
      { status: 403 }
    )
  }

  const ip = clientIpFromHeaders(request.headers)
  const rateLimit = applyRateLimit(
    `admin-blog-publish:${session.user.id}:${ip}`,
    20,
    60
  )

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error: "Too many publish attempts. Please wait.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      }
    )
  }

  let payload: PublishPayload

  try {
    payload = (await request.json()) as PublishPayload
  } catch {
    return NextResponse.json(
      {
        error: "Invalid JSON payload.",
      },
      { status: 400 }
    )
  }

  const title = asString(payload.title)
  const excerpt = asString(payload.excerpt)
  const content = asString(payload.content)
  const author = asString(payload.author)

  if (!title || !excerpt || !content || !author) {
    return NextResponse.json(
      {
        error: "title, excerpt, content, and author are required.",
      },
      { status: 400 }
    )
  }

  if (
    title.length > 160 ||
    excerpt.length > 800 ||
    content.length > 20000 ||
    author.length > 120
  ) {
    return NextResponse.json(
      {
        error: "One or more fields exceed the allowed length.",
      },
      { status: 400 }
    )
  }

  if (content.length < 120) {
    return NextResponse.json(
      {
        error: "Content is too short.",
      },
      { status: 400 }
    )
  }

  try {
    await publishBlogPost({
      title,
      excerpt,
      content,
      author,
      email: session.user.email,
    })

    console.info("[admin-blog-publish] published", {
      adminUserId: session.user.id,
      adminEmail: session.user.email,
      title,
    })

    return NextResponse.json(
      {
        ok: true,
        message: "Post published successfully.",
      },
      { status: 201 }
    )
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to publish blog post."

    return NextResponse.json(
      {
        error: message,
      },
      { status: 500 }
    )
  }
}
