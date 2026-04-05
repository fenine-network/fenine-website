import { NextResponse } from "next/server"

import { clientIpFromHeaders, isAdminEmail } from "@/lib/admin-access"
import { auth } from "@/lib/auth"
import { isAirtableConfigured, setEcosystemApproval } from "@/lib/airtable"
import { applyRateLimit } from "@/lib/rate-limit"

type ApprovalPayload = {
  recordId?: unknown
  approved?: unknown
}

function asString(value: unknown) {
  return typeof value === "string" ? value.trim() : ""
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
    `ecosystem-approval:${session.user.id}:${ip}`,
    60,
    60
  )

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error: "Too many approval requests. Please wait.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      }
    )
  }

  let payload: ApprovalPayload

  try {
    payload = (await request.json()) as ApprovalPayload
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    )
  }

  const recordId = asString(payload.recordId)
  const approved =
    typeof payload.approved === "boolean" ? payload.approved : null

  if (!recordId || approved === null) {
    return NextResponse.json(
      { error: "recordId and approved(boolean) are required." },
      { status: 400 }
    )
  }

  try {
    await setEcosystemApproval(recordId, approved)

    console.info("[ecosystem-approval] updated", {
      adminUserId: session.user.id,
      adminEmail: session.user.email,
      recordId,
      approved,
    })

    return NextResponse.json({
      ok: true,
      status: approved ? "approved" : "pending",
    })
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update approval"

    return NextResponse.json(
      {
        error: message,
      },
      { status: 500 }
    )
  }
}
