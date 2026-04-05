import { mkdirSync } from "node:fs"
import { dirname, resolve } from "node:path"

import { betterAuth } from "better-auth"
import { APIError, createAuthMiddleware } from "better-auth/api"
import { nextCookies } from "better-auth/next-js"
import Database from "better-sqlite3"

import { getAdminEmails } from "./admin-access"

const defaultSecret = "change-this-development-secret-to-a-long-random-value"
const defaultBaseUrl = "http://localhost:3000"

const dbFilePath = resolve(
  process.cwd(),
  process.env.BETTER_AUTH_DB_PATH || "data/better-auth.db"
)

mkdirSync(dirname(dbFilePath), { recursive: true })

const database = new Database(dbFilePath)

export const auth = betterAuth({
  appName: "Fenine Admin",
  baseURL: process.env.BETTER_AUTH_URL || defaultBaseUrl,
  secret: process.env.BETTER_AUTH_SECRET || defaultSecret,
  database,
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") {
        return
      }

      const email =
        typeof ctx.body?.email === "string"
          ? ctx.body.email.trim().toLowerCase()
          : ""
      const allowedAdmins = getAdminEmails()

      if (allowedAdmins.length === 0) {
        throw new APIError("BAD_REQUEST", {
          message: "ADMIN_EMAILS is not configured.",
        })
      }

      if (!email || !allowedAdmins.includes(email)) {
        throw new APIError("FORBIDDEN", {
          message: "Email is not allowed for admin setup.",
        })
      }
    }),
  },
  plugins: [nextCookies()],
})
