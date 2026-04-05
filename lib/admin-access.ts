export function getAdminEmails() {
  const source = process.env.ADMIN_EMAILS || ""

  return source
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean)
}

export function isAdminEmail(email: string | null | undefined) {
  if (!email) {
    return false
  }

  const adminEmails = getAdminEmails()
  return adminEmails.includes(email.toLowerCase())
}

export function clientIpFromHeaders(headers: Headers) {
  const forwarded = headers.get("x-forwarded-for") || ""
  const realIp = headers.get("x-real-ip") || ""
  const candidate = forwarded.split(",")[0]?.trim() || realIp.trim()

  return candidate || "unknown"
}
