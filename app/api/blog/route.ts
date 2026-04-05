import { NextResponse } from "next/server"

import { getApprovedBlogPosts, isAirtableConfigured } from "@/lib/airtable"

export async function GET() {
  if (!isAirtableConfigured("blog")) {
    return NextResponse.json({
      posts: [],
      configured: false,
    })
  }

  try {
    const posts = await getApprovedBlogPosts()

    return NextResponse.json({
      posts,
      configured: true,
    })
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch blog posts"

    return NextResponse.json(
      {
        error: message,
      },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  void request

  return NextResponse.json(
    {
      error: "Public blog submission is disabled.",
    },
    { status: 405 }
  )
}
