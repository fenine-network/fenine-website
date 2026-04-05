"use client"

import { useRouter } from "next/navigation"

import { signOut } from "@/lib/auth-client"

import { Button } from "@/components/ui/button"

export function AdminSignOutButton() {
  const router = useRouter()

  return (
    <Button
      size="xs"
      variant="outline"
      onClick={async () => {
        await signOut()
        router.push("/admin/login")
        router.refresh()
      }}
    >
      Sign Out
    </Button>
  )
}
