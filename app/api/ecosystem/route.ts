import { NextResponse } from "next/server"

import { clientIpFromHeaders } from "@/lib/admin-access"
import {
  getApprovedEcosystemProjects,
  isAirtableConfigured,
  submitEcosystemProject,
} from "@/lib/airtable"
import { applyRateLimit } from "@/lib/rate-limit"

const MAX_TEXT = 5000

type EcosystemSubmissionPayload = {
  name?: unknown
  category?: unknown
  description?: unknown
  website?: unknown
  tags?: unknown
  email?: unknown
}

function asString(value: unknown) {
  return typeof value === "string" ? value.trim() : ""
}

function normalizeTags(value: unknown) {
  if (Array.isArray(value)) {
    return value
      .map((item) => (typeof item === "string" ? item.trim() : ""))
      .filter(Boolean)
  }

  if (typeof value === "string") {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)
  }

  return []
}

function isValidUrl(value: string) {
  try {
    const candidate = new URL(value)
    return candidate.protocol === "http:" || candidate.protocol === "https:"
  } catch {
    return false
  }
}

export async function GET() {
  if (!isAirtableConfigured("ecosystem")) {
    return NextResponse.json({
      projects: [],
      configured: false,
    })
  }

  try {
    const projects = await getApprovedEcosystemProjects()

    return NextResponse.json({
      projects,
      configured: true,
    })
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Failed to fetch ecosystem projects"

    console.warn("[ecosystem:list] falling back to empty list", { message })

    return NextResponse.json({
      projects: [],
      configured: true,
      warning: message,
    })
  }
}

export async function POST(request: Request) {
  if (!isAirtableConfigured("ecosystem")) {
    return NextResponse.json(
      {
        error: "Airtable is not configured.",
      },
      { status: 503 }
    )
  }

  const ip = clientIpFromHeaders(request.headers)
  const rateLimit = applyRateLimit(`ecosystem-submit:${ip}`, 10, 60)

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error: "Too many submissions. Please wait before trying again.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      }
    )
  }

  let payload: EcosystemSubmissionPayload

  try {
    payload = (await request.json()) as EcosystemSubmissionPayload
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    )
  }

  const name = asString(payload.name)
  const category = asString(payload.category)
  const description = asString(payload.description)
  const website = asString(payload.website)
  const email = asString(payload.email)
  const tags = normalizeTags(payload.tags)

  if (!name || !category || !description || !website || !email) {
    return NextResponse.json(
      {
        error: "name, category, description, website, and email are required.",
      },
      { status: 400 }
    )
  }

  if (
    name.length > 160 ||
    category.length > 80 ||
    description.length > MAX_TEXT ||
    website.length > 2048 ||
    email.length > 254
  ) {
    return NextResponse.json(
      { error: "One or more fields exceed the allowed length." },
      { status: 400 }
    )
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Invalid email format." },
      { status: 400 }
    )
  }

  if (!isValidUrl(website)) {
    return NextResponse.json(
      { error: "Website must be a valid http/https URL." },
      { status: 400 }
    )
  }

  try {
    await submitEcosystemProject({
      name,
      category,
      description,
      website,
      tags,
      email,
    })

    return NextResponse.json(
      {
        ok: true,
        message: "Project submitted and waiting for approval.",
      },
      { status: 201 }
    )
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Failed to submit ecosystem project"

    return NextResponse.json(
      {
        error: message,
      },
      { status: 500 }
    )
  }
}
