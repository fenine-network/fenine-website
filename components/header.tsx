"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { BrandLogo } from "@/components/brand-logo"
import { cn } from "@/lib/utils"
import { useScroll } from "@/hooks/use-scroll"
import { Button } from "@/components/ui/button"
import { MobileNav } from "@/components/mobile-nav"
import { NavResourcesDropdown } from "@/components/site/nav-resources-dropdown"
import { ThemeToggleButton } from "@/components/site/theme-toggle-button"

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Governance", href: "/governance" },
  { label: "Blog", href: "/blog" },
] as const

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/"
  return pathname.startsWith(href)
}

export function Header() {
  const scrolled = useScroll(10)
  const pathname = usePathname()

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur",
        "mx-auto w-full md:transition-all md:ease-out",
        {
          "md:top-2 md:max-w-6xl md:border md:shadow-sm": scrolled,
        }
      )}
    >
      <nav
        className={cn(
          "mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4 sm:px-6 md:h-12 md:transition-all md:ease-out",
          {
            "md:px-4": scrolled,
          }
        )}
      >
        <Link
          href="/"
          className="inline-flex items-center rounded-none px-2 py-1 hover:bg-muted"
        >
          <BrandLogo priority className="max-h-6" />
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Button
              key={link.label}
              size="sm"
              variant={
                isActivePath(pathname, link.href) ? "secondary" : "ghost"
              }
              render={<Link href={link.href} />}
              nativeButton={false}
            >
              {link.label}
            </Button>
          ))}
          <NavResourcesDropdown />
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="xs"
            render={<Link href="/documentation" />}
            nativeButton={false}
            className="hidden sm:inline-flex"
          >
            Launch Apps
          </Button>
          <ThemeToggleButton />
          <MobileNav />
        </div>
      </nav>
    </header>
  )
}
