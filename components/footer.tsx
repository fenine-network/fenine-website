"use client"

import Link from "next/link"
import {
  DiscordLogoIcon,
  GithubLogoIcon,
  GlobeIcon,
  XLogoIcon,
} from "@phosphor-icons/react"

import { BrandLogo } from "@/components/brand-logo"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const resources = [
  { title: "Documentation", href: "/documentation" },
  { title: "Governance", href: "/governance" },
  { title: "Blog", href: "/blog" },
  { title: "Quickstart", href: "/documentation#quickstart" },
  { title: "Protocol Guide", href: "/documentation#protocol" },
]

const company = [
  { title: "About", href: "/about" },
  { title: "Home", href: "/" },
  { title: "Privacy Policy", href: "#" },
  { title: "Terms of Service", href: "#" },
]

const socialLinks = [
  { icon: <XLogoIcon />, href: "#", label: "X" },
  { icon: <DiscordLogoIcon />, href: "#", label: "Discord" },
  { icon: <GithubLogoIcon />, href: "#", label: "GitHub" },
  { icon: <GlobeIcon />, href: "#", label: "Website" },
]

export function Footer() {
  return (
    <footer className="relative border-t border-border/80 bg-muted/20">
      <div
        className={cn(
          "mx-auto max-w-6xl",
          "dark:bg-[radial-gradient(35%_80%_at_15%_0%,--theme(--color-foreground/.08),transparent)]"
        )}
      >
        <div className="grid grid-cols-6 gap-6 px-4 py-10 sm:px-6">
          <div className="col-span-6 flex flex-col gap-4 pt-2 md:col-span-4">
            <Link className="w-max" href="/">
              <BrandLogo className="max-h-6" />
            </Link>
            <p className="max-w-md text-sm text-muted-foreground">
              A community-first blockchain powered by FPoS, designed for
              inclusive participation, transparent coordination, and sustainable
              long-term impact.
            </p>
            <div className="flex gap-2">
              {socialLinks.map((item) => (
                <Button
                  key={item.label}
                  size="icon-sm"
                  variant="outline"
                  render={
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={item.label}
                    />
                  }
                  nativeButton={false}
                >
                  {item.icon}
                </Button>
              ))}
            </div>
          </div>

          <div className="col-span-3 w-full md:col-span-1">
            <span className="text-xs text-muted-foreground">Resources</span>
            <div className="mt-2 flex flex-col gap-2">
              {resources.map(({ href, title }) => (
                <Link
                  key={title}
                  className="w-max text-sm hover:underline"
                  href={href}
                >
                  {title}
                </Link>
              ))}
            </div>
          </div>

          <div className="col-span-3 w-full md:col-span-1">
            <span className="text-xs text-muted-foreground">Company</span>
            <div className="mt-2 flex flex-col gap-2">
              {company.map(({ href, title }) => (
                <Link
                  key={title}
                  className="w-max text-sm hover:underline"
                  href={href}
                >
                  {title}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border/80 px-4 py-4 sm:px-6">
          <p className="text-center text-sm font-light text-muted-foreground">
            © {new Date().getFullYear()} Fenine Network. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
