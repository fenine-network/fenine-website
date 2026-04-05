# Fenine Website

Next.js website for Fenine Network.

## Airtable Integration

This project is integrated with Airtable for:

- Blog publishing flow (`/blog` + `/api/blog`)
- Governance project submission and approval flow (`/governance` + `/api/ecosystem`)

### Security model

- `/blog` is **read-only** for public users.
- Public blog submission endpoint is disabled (`POST /api/blog` returns `405`).
- Blog publishing is admin-only via `/admin/blog` and `POST /api/admin/blog/publish`.
- Governance approval is admin-only via Better Auth session (no shared secret header).
- Admin routes include server-side authorization checks and in-memory rate limiting.

### 1) Configure environment

Copy `.env.example` to `.env.local` and fill values:

```bash
cp .env.example .env.local
```

Required minimum keys:

- `AIRTABLE_API_TOKEN`
- `AIRTABLE_BLOG_BASE_ID` (or fallback `AIRTABLE_BASE_ID`)
- `AIRTABLE_ECOSYSTEM_BASE_ID` (or fallback `AIRTABLE_BASE_ID`)
- `BETTER_AUTH_SECRET`
- `BETTER_AUTH_URL`
- `ADMIN_EMAILS`

If you keep blog and ecosystem in different Airtable bases, set both
`AIRTABLE_BLOG_BASE_ID` and `AIRTABLE_ECOSYSTEM_BASE_ID`.

If your field/table names differ, adjust the optional Airtable mapping variables in `.env.local`.

For Better Auth SQLite path, optional:

- `BETTER_AUTH_DB_PATH` (default: `data/better-auth.db`)

### 2) Admin auth setup (Better Auth)

1. Create admin account at `/admin/setup` using an email listed in `ADMIN_EMAILS`
2. Sign in at `/admin/login`
3. Publish blog posts at `/admin/blog`

Better Auth handler route is mounted at:

- `/api/auth/[...all]`

### 3) Blog flow

- `GET /api/blog`: returns approved blog posts from Airtable
- `POST /api/blog`: disabled (public submission blocked)
- Public UI: `/blog` and `/blog/[slug]`
- Admin publish UI: `/admin/blog`
- Admin publish API: `POST /api/admin/blog/publish`

### 4) Governance submission flow

- `GET /api/ecosystem`: returns approved governance ecosystem projects
- `POST /api/ecosystem`: submits new project with pending status
- `POST /api/ecosystem/approval`: approve/revert project status
  - requires Better Auth admin session

Example approval request:

```bash
curl -X POST http://localhost:3000/api/ecosystem/approval \
  -H "Content-Type: application/json" \
  -d '{"recordId":"recXXXXXXXXXXXXXX","approved":true}'
```
