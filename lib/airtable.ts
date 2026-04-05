import "server-only"

const AIRTABLE_API_BASE = "https://api.airtable.com/v0"

type AirtableFields = Record<string, unknown>

type AirtableRecord<T extends AirtableFields> = {
  id: string
  createdTime: string
  fields: T
}

type AirtableListResponse<T extends AirtableFields> = {
  records: Array<AirtableRecord<T>>
  offset?: string
}

type AirtableApiError = {
  error?: {
    type?: string
    message?: string
  }
}

type ListRecordsOptions = {
  pageSize?: number
  maxRecords?: number
  filterByFormula?: string
  sortField?: string
  sortDirection?: "asc" | "desc"
}

type FetchBehaviorOptions = {
  cache?: RequestCache
  next?: {
    revalidate?: number
    tags?: string[]
  }
}

type AirtableConfig = {
  apiToken: string
  blogBaseId: string
  ecosystemBaseId: string
  blogTable: string
  blogStatusField: string
  blogApprovedValue: string
  blogPendingValue: string
  blogTitleField: string
  blogSlugField: string
  blogExcerptField: string
  blogContentField: string
  blogAuthorField: string
  blogPublishedAtField: string
  blogCoverImageField: string
  blogSourceField: string
  blogSubmitterEmailField: string
  ecosystemTable: string
  ecosystemStatusField: string
  ecosystemApprovedValue: string
  ecosystemPendingValue: string
  ecosystemNameField: string
  ecosystemCategoryField: string
  ecosystemDescriptionField: string
  ecosystemWebsiteField: string
  ecosystemTagsField: string
  ecosystemIconField: string
  ecosystemSubmitterEmailField: string
}

type AirtableRequestContext = {
  apiToken: string
  baseId: string
}

export type BlogPost = {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  author: string
  publishedAt: string
  coverImage?: string
}

export type EcosystemProject = {
  id: string
  name: string
  category: string
  description: string
  website: string
  tags: string[]
  icon?: string
}

export type BlogSubmissionInput = {
  title: string
  excerpt: string
  content: string
  author: string
  email?: string
}

export type EcosystemSubmissionInput = {
  name: string
  category: string
  description: string
  website: string
  tags: string[]
  email: string
}

function readEnv(name: string, fallback = "") {
  return process.env[name]?.trim() || fallback
}

export function isAirtableConfigured(
  scope: "all" | "blog" | "ecosystem" = "all"
) {
  const token = readEnv("AIRTABLE_API_TOKEN")
  const fallbackBase = readEnv("AIRTABLE_BASE_ID")
  const blogBase = readEnv("AIRTABLE_BLOG_BASE_ID", fallbackBase)
  const ecosystemBase = readEnv("AIRTABLE_ECOSYSTEM_BASE_ID", fallbackBase)

  if (scope === "blog") {
    return Boolean(token && blogBase)
  }

  if (scope === "ecosystem") {
    return Boolean(token && ecosystemBase)
  }

  return Boolean(token && blogBase && ecosystemBase)
}

function getAirtableConfig(): AirtableConfig {
  const apiToken = readEnv("AIRTABLE_API_TOKEN")
  const fallbackBaseId = readEnv("AIRTABLE_BASE_ID")
  const blogBaseId = readEnv("AIRTABLE_BLOG_BASE_ID", fallbackBaseId)
  const ecosystemBaseId = readEnv("AIRTABLE_ECOSYSTEM_BASE_ID", fallbackBaseId)

  if (!apiToken) {
    throw new Error("Airtable is not configured. Set AIRTABLE_API_TOKEN.")
  }

  return {
    apiToken,
    blogBaseId,
    ecosystemBaseId,
    blogTable: readEnv("AIRTABLE_BLOG_TABLE", "BlogPosts"),
    blogStatusField: readEnv("AIRTABLE_BLOG_STATUS_FIELD", "Status"),
    blogApprovedValue: readEnv("AIRTABLE_BLOG_APPROVED_VALUE", "Published"),
    blogPendingValue: readEnv("AIRTABLE_BLOG_PENDING_VALUE", "Pending"),
    blogTitleField: readEnv("AIRTABLE_BLOG_TITLE_FIELD", "Title"),
    blogSlugField: readEnv("AIRTABLE_BLOG_SLUG_FIELD", "Slug"),
    blogExcerptField: readEnv("AIRTABLE_BLOG_EXCERPT_FIELD", "Excerpt"),
    blogContentField: readEnv("AIRTABLE_BLOG_CONTENT_FIELD", "Content"),
    blogAuthorField: readEnv("AIRTABLE_BLOG_AUTHOR_FIELD", "Author"),
    blogPublishedAtField: readEnv(
      "AIRTABLE_BLOG_PUBLISHED_AT_FIELD",
      "PublishedAt"
    ),
    blogCoverImageField: readEnv(
      "AIRTABLE_BLOG_COVER_IMAGE_FIELD",
      "CoverImage"
    ),
    blogSourceField: readEnv("AIRTABLE_BLOG_SOURCE_FIELD", "Source"),
    blogSubmitterEmailField: readEnv(
      "AIRTABLE_BLOG_SUBMITTER_EMAIL_FIELD",
      "SubmitterEmail"
    ),
    ecosystemTable: readEnv("AIRTABLE_ECOSYSTEM_TABLE", "EcosystemProjects"),
    ecosystemStatusField: readEnv("AIRTABLE_ECOSYSTEM_STATUS_FIELD", "Status"),
    ecosystemApprovedValue: readEnv(
      "AIRTABLE_ECOSYSTEM_APPROVED_VALUE",
      "Approved"
    ),
    ecosystemPendingValue: readEnv(
      "AIRTABLE_ECOSYSTEM_PENDING_VALUE",
      "Pending"
    ),
    ecosystemNameField: readEnv("AIRTABLE_ECOSYSTEM_NAME_FIELD", "ProjectName"),
    ecosystemCategoryField: readEnv(
      "AIRTABLE_ECOSYSTEM_CATEGORY_FIELD",
      "Category"
    ),
    ecosystemDescriptionField: readEnv(
      "AIRTABLE_ECOSYSTEM_DESCRIPTION_FIELD",
      "Description"
    ),
    ecosystemWebsiteField: readEnv(
      "AIRTABLE_ECOSYSTEM_WEBSITE_FIELD",
      "Website"
    ),
    ecosystemTagsField: readEnv("AIRTABLE_ECOSYSTEM_TAGS_FIELD", "Tags"),
    ecosystemIconField: readEnv("AIRTABLE_ECOSYSTEM_ICON_FIELD", "Icon"),
    ecosystemSubmitterEmailField: readEnv(
      "AIRTABLE_ECOSYSTEM_SUBMITTER_EMAIL_FIELD",
      "SubmitterEmail"
    ),
  }
}

function getBlogRequestContext(config: AirtableConfig): AirtableRequestContext {
  if (!config.blogBaseId) {
    throw new Error(
      "Blog Airtable base is not configured. Set AIRTABLE_BLOG_BASE_ID (or AIRTABLE_BASE_ID fallback)."
    )
  }

  return {
    apiToken: config.apiToken,
    baseId: config.blogBaseId,
  }
}

function getEcosystemRequestContext(
  config: AirtableConfig
): AirtableRequestContext {
  if (!config.ecosystemBaseId) {
    throw new Error(
      "Ecosystem Airtable base is not configured. Set AIRTABLE_ECOSYSTEM_BASE_ID (or AIRTABLE_BASE_ID fallback)."
    )
  }

  return {
    apiToken: config.apiToken,
    baseId: config.ecosystemBaseId,
  }
}

async function airtableRequest<T>(
  context: AirtableRequestContext,
  path: string,
  init: RequestInit & FetchBehaviorOptions
): Promise<T> {
  const response = await fetch(
    `${AIRTABLE_API_BASE}/${context.baseId}/${path}`,
    {
      ...init,
      headers: {
        Authorization: `Bearer ${context.apiToken}`,
        "Content-Type": "application/json",
        ...init.headers,
      },
      cache: init.cache,
      next: init.next,
    }
  )

  const payload = (await response.json().catch(() => null)) as unknown

  if (!response.ok) {
    const details = getAirtableErrorDetails(payload)
    const code = details?.type?.trim()
    const detailMessage = details?.message?.trim()
    const message =
      (code && detailMessage
        ? `${code}: ${detailMessage}`
        : detailMessage ||
          code ||
          `Airtable request failed (${response.status})`) ??
      `Airtable request failed (${response.status})`

    console.warn("[airtable] request failed", {
      status: response.status,
      baseId: context.baseId,
      path,
      code,
      detailMessage,
    })

    throw new Error(message)
  }

  return payload as T
}

function getAirtableErrorDetails(payload: unknown) {
  if (!payload || typeof payload !== "object") {
    return undefined
  }

  const maybeError = (payload as AirtableApiError).error
  if (!maybeError || typeof maybeError !== "object") {
    return undefined
  }

  return maybeError
}

function firstNonEmptyString(fields: AirtableFields, keys: string[]) {
  for (const key of keys) {
    const value = fields[key]
    if (typeof value === "string" && value.trim()) {
      return value.trim()
    }
  }

  return ""
}

function toStringArray(value: unknown): string[] {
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

function extractAttachmentUrl(value: unknown) {
  if (typeof value === "string" && value.trim()) {
    return value
  }

  if (!Array.isArray(value) || value.length === 0) {
    return undefined
  }

  const first = value[0]
  if (!first || typeof first !== "object") {
    return undefined
  }

  const candidate = first as { url?: unknown }
  if (typeof candidate.url === "string" && candidate.url.trim()) {
    return candidate.url
  }

  return undefined
}

function slugify(input: string) {
  const fallback = "untitled-post"
  const slug = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")

  return slug || fallback
}

function escapeFormulaValue(input: string) {
  return input.replace(/\\/g, "\\\\").replace(/'/g, "\\'")
}

function statusFormula(field: string, value: string) {
  return `{${field}}='${escapeFormulaValue(value)}'`
}

async function listRecords(
  context: AirtableRequestContext,
  tableName: string,
  options: ListRecordsOptions,
  requestOptions?: FetchBehaviorOptions
) {
  const pageSize = Math.min(Math.max(options.pageSize ?? 100, 1), 100)
  const maxRecords = Math.min(Math.max(options.maxRecords ?? pageSize, 1), 1000)
  const table = encodeURIComponent(tableName)

  const records: AirtableRecord<AirtableFields>[] = []
  let offset: string | undefined

  do {
    const params = new URLSearchParams()
    params.set(
      "pageSize",
      String(Math.min(pageSize, maxRecords - records.length))
    )

    if (options.filterByFormula) {
      params.set("filterByFormula", options.filterByFormula)
    }

    if (options.sortField) {
      params.set("sort[0][field]", options.sortField)
      params.set("sort[0][direction]", options.sortDirection || "asc")
    }

    if (offset) {
      params.set("offset", offset)
    }

    const path = `${table}?${params.toString()}`

    const page = await airtableRequest<AirtableListResponse<AirtableFields>>(
      context,
      path,
      {
        method: "GET",
        cache: requestOptions?.cache,
        next: requestOptions?.next,
      }
    )

    records.push(...page.records)
    offset = page.offset
  } while (offset && records.length < maxRecords)

  return records.slice(0, maxRecords)
}

async function findBlogPostBySlug(slug: string) {
  const config = getAirtableConfig()
  const context = getBlogRequestContext(config)
  const records = await listRecords(
    context,
    config.blogTable,
    {
      pageSize: 10,
      maxRecords: 1,
      filterByFormula: `{${config.blogSlugField}}='${escapeFormulaValue(slug)}'`,
    },
    { cache: "no-store" }
  )

  return records[0]
}

async function createUniqueBlogSlug(title: string) {
  const baseSlug = slugify(title)
  let attempt = 0

  while (attempt < 20) {
    const candidate =
      attempt === 0 ? baseSlug : `${baseSlug}-${Date.now()}-${attempt}`

    const existing = await findBlogPostBySlug(candidate)
    if (!existing) {
      return candidate
    }

    attempt += 1
  }

  return `${baseSlug}-${Date.now()}`
}

export async function getApprovedBlogPosts(limit = 30): Promise<BlogPost[]> {
  if (!isAirtableConfigured("blog")) {
    return []
  }

  const config = getAirtableConfig()
  const context = getBlogRequestContext(config)
  const records = await listRecords(
    context,
    config.blogTable,
    {
      pageSize: Math.min(Math.max(limit, 1), 100),
      maxRecords: limit,
      filterByFormula: statusFormula(
        config.blogStatusField,
        config.blogApprovedValue
      ),
      sortField: config.blogPublishedAtField,
      sortDirection: "desc",
    },
    {
      next: { revalidate: 120 },
    }
  )

  return records.map((record) => {
    const title = firstNonEmptyString(record.fields, [
      config.blogTitleField,
      "Title",
      "Name",
    ])
    const customSlug = firstNonEmptyString(record.fields, [
      config.blogSlugField,
      "Slug",
    ])

    return {
      id: record.id,
      title: title || "Untitled",
      slug: customSlug || slugify(title),
      excerpt:
        firstNonEmptyString(record.fields, [
          config.blogExcerptField,
          "Excerpt",
          "Summary",
        ]) || "No excerpt available.",
      content: firstNonEmptyString(record.fields, [
        config.blogContentField,
        "Content",
        "Body",
      ]),
      author:
        firstNonEmptyString(record.fields, [
          config.blogAuthorField,
          "Author",
        ]) || "Fenine Team",
      publishedAt:
        firstNonEmptyString(record.fields, [
          config.blogPublishedAtField,
          "PublishedAt",
          "Published At",
        ]) || record.createdTime,
      coverImage:
        extractAttachmentUrl(record.fields[config.blogCoverImageField]) ||
        firstNonEmptyString(record.fields, [
          config.blogCoverImageField,
          "CoverImage",
          "Cover Image",
        ]) ||
        undefined,
    }
  })
}

async function createBlogRecord(
  input: BlogSubmissionInput,
  mode: "pending" | "published",
  source: string
) {
  const config = getAirtableConfig()
  const context = getBlogRequestContext(config)
  const table = encodeURIComponent(config.blogTable)
  const uniqueSlug = await createUniqueBlogSlug(input.title)
  const statusValue =
    mode === "published" ? config.blogApprovedValue : config.blogPendingValue

  const fields: AirtableFields = {
    [config.blogTitleField]: input.title,
    [config.blogSlugField]: uniqueSlug,
    [config.blogExcerptField]: input.excerpt,
    [config.blogContentField]: input.content,
    [config.blogAuthorField]: input.author,
    [config.blogStatusField]: statusValue,
    [config.blogSourceField]: source,
  }

  if (mode === "published") {
    fields[config.blogPublishedAtField] = new Date().toISOString()
  }

  if (input.email) {
    fields[config.blogSubmitterEmailField] = input.email
  }

  await airtableRequest(context, table, {
    method: "POST",
    body: JSON.stringify({
      records: [{ fields }],
      typecast: true,
    }),
    cache: "no-store",
  })
}

export async function submitBlogPost(input: BlogSubmissionInput) {
  await createBlogRecord(input, "pending", "Website")
}

export async function publishBlogPost(input: BlogSubmissionInput) {
  await createBlogRecord(input, "published", "AdminPanel")
}

export async function getApprovedEcosystemProjects(
  limit = 60
): Promise<EcosystemProject[]> {
  if (!isAirtableConfigured("ecosystem")) {
    return []
  }

  const config = getAirtableConfig()
  const context = getEcosystemRequestContext(config)
  const records = await listRecords(
    context,
    config.ecosystemTable,
    {
      pageSize: Math.min(Math.max(limit, 1), 100),
      maxRecords: limit,
      filterByFormula: statusFormula(
        config.ecosystemStatusField,
        config.ecosystemApprovedValue
      ),
      sortField: config.ecosystemNameField,
      sortDirection: "asc",
    },
    {
      next: { revalidate: 120 },
    }
  )

  return records.map((record) => {
    const primaryTags = toStringArray(record.fields[config.ecosystemTagsField])
    const fallbackTags = toStringArray(record.fields.Tags)

    return {
      id: record.id,
      name:
        firstNonEmptyString(record.fields, [
          config.ecosystemNameField,
          "ProjectName",
          "Name",
        ]) || "Untitled Project",
      category:
        firstNonEmptyString(record.fields, [
          config.ecosystemCategoryField,
          "Category",
        ]) || "General",
      description:
        firstNonEmptyString(record.fields, [
          config.ecosystemDescriptionField,
          "Description",
        ]) || "No description available.",
      website:
        firstNonEmptyString(record.fields, [
          config.ecosystemWebsiteField,
          "Website",
          "URL",
        ]) || "#",
      tags: primaryTags.length > 0 ? primaryTags : fallbackTags,
      icon:
        firstNonEmptyString(record.fields, [
          config.ecosystemIconField,
          "Icon",
        ]) || undefined,
    }
  })
}

export async function submitEcosystemProject(input: EcosystemSubmissionInput) {
  const config = getAirtableConfig()
  const context = getEcosystemRequestContext(config)
  const table = encodeURIComponent(config.ecosystemTable)

  const fields: AirtableFields = {
    [config.ecosystemNameField]: input.name,
    [config.ecosystemCategoryField]: input.category,
    [config.ecosystemDescriptionField]: input.description,
    [config.ecosystemWebsiteField]: input.website,
    [config.ecosystemTagsField]: input.tags.join(", "),
    [config.ecosystemSubmitterEmailField]: input.email,
    [config.ecosystemStatusField]: config.ecosystemPendingValue,
  }

  await airtableRequest(context, table, {
    method: "POST",
    body: JSON.stringify({
      records: [{ fields }],
      typecast: true,
    }),
    cache: "no-store",
  })
}

export async function setEcosystemApproval(
  recordId: string,
  approved: boolean
) {
  const config = getAirtableConfig()
  const context = getEcosystemRequestContext(config)
  const table = encodeURIComponent(config.ecosystemTable)
  const safeRecordId = encodeURIComponent(recordId)
  const status = approved
    ? config.ecosystemApprovedValue
    : config.ecosystemPendingValue

  await airtableRequest(context, `${table}/${safeRecordId}`, {
    method: "PATCH",
    body: JSON.stringify({
      fields: {
        [config.ecosystemStatusField]: status,
      },
      typecast: true,
    }),
    cache: "no-store",
  })
}

export async function getBlogPostBySlug(slug: string) {
  if (!isAirtableConfigured("blog")) {
    return null
  }

  const config = getAirtableConfig()
  const context = getBlogRequestContext(config)
  const records = await listRecords(
    context,
    config.blogTable,
    {
      pageSize: 5,
      maxRecords: 1,
      filterByFormula: `AND(${statusFormula(config.blogStatusField, config.blogApprovedValue)}, {${config.blogSlugField}}='${escapeFormulaValue(slug)}')`,
    },
    {
      next: { revalidate: 120 },
    }
  )

  const record = records[0]
  if (!record) {
    return null
  }

  const title = firstNonEmptyString(record.fields, [
    config.blogTitleField,
    "Title",
    "Name",
  ])

  return {
    id: record.id,
    title: title || "Untitled",
    slug:
      firstNonEmptyString(record.fields, [config.blogSlugField, "Slug"]) ||
      slugify(title),
    excerpt:
      firstNonEmptyString(record.fields, [
        config.blogExcerptField,
        "Excerpt",
        "Summary",
      ]) || "No excerpt available.",
    content: firstNonEmptyString(record.fields, [
      config.blogContentField,
      "Content",
      "Body",
    ]),
    author:
      firstNonEmptyString(record.fields, [config.blogAuthorField, "Author"]) ||
      "Fenine Team",
    publishedAt:
      firstNonEmptyString(record.fields, [
        config.blogPublishedAtField,
        "PublishedAt",
        "Published At",
      ]) || record.createdTime,
    coverImage:
      extractAttachmentUrl(record.fields[config.blogCoverImageField]) ||
      firstNonEmptyString(record.fields, [
        config.blogCoverImageField,
        "CoverImage",
        "Cover Image",
      ]) ||
      undefined,
  } satisfies BlogPost
}
