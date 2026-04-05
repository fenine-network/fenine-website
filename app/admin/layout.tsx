import Link from "next/link"
import { headers } from "next/headers"

import { AdminSignOutButton } from "@/components/site/admin-sign-out-button"
import { Button } from "@/components/ui/button"
import { auth } from "@/lib/auth"

export default async function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  return (
    <>
      <div className="border-b border-border/80 bg-muted/20">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-2 text-xs sm:px-6">
          <p className="text-muted-foreground">Fenine Admin</p>
          <div className="flex items-center gap-2">
            <Button
              size="xs"
              variant="outline"
              render={<Link href="/admin/setup" />}
              nativeButton={false}
            >
              Setup
            </Button>
            <Button
              size="xs"
              variant="outline"
              render={<Link href="/admin/login" />}
              nativeButton={false}
            >
              Login
            </Button>
            <Button
              size="xs"
              render={<Link href="/admin/blog" />}
              nativeButton={false}
            >
              Publish
            </Button>
            {session?.user ? <AdminSignOutButton /> : null}
          </div>
        </div>
      </div>
      {children}
    </>
  )
}
