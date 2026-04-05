"use client"

import Link from "next/link"
import {
  ArrowsLeftRightIcon,
  BookOpenIcon,
  CompassToolIcon,
  ListIcon,
  XIcon,
} from "@phosphor-icons/react"
import React from "react"

import { navLinks } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Portal, PortalBackdrop } from "@/components/ui/portal"
import { cn } from "@/lib/utils"

export function MobileNav() {
  const [open, setOpen] = React.useState(false)

  const resourceLinks = [
    {
      label: "Explorer",
      href: "#",
      Icon: CompassToolIcon,
    },
    {
      label: "Bridge",
      href: "#",
      Icon: ArrowsLeftRightIcon,
    },
    {
      label: "Documentation",
      href: "/documentation",
      Icon: BookOpenIcon,
    },
  ]

  return (
    <div className="md:hidden">
      <Button
        aria-controls="mobile-menu"
        aria-expanded={open}
        aria-label="Toggle menu"
        className="md:hidden"
        onClick={() => setOpen(!open)}
        size="icon-sm"
        variant="outline"
      >
        {open ? <XIcon className="size-4" /> : <ListIcon className="size-4" />}
      </Button>

      {open && (
        <Portal className="top-14" id="mobile-menu">
          <PortalBackdrop onClick={() => setOpen(false)} />
          <div
            className={cn(
              "size-full p-4",
              "ease-out data-[slot=open]:animate-in data-[slot=open]:zoom-in-97"
            )}
            data-slot={open ? "open" : "closed"}
          >
            <div className="grid gap-y-2">
              {navLinks.map((link) => (
                <Button
                  key={link.label}
                  className="justify-start"
                  variant="ghost"
                  render={<Link href={link.href} />}
                  nativeButton={false}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Button>
              ))}
            </div>

            <div className="mt-4 border border-border/80 p-2">
              <p className="px-2 py-1 text-[11px] text-muted-foreground">
                Resources
              </p>
              <div className="grid gap-y-1">
                {resourceLinks.map((item) => (
                  <Button
                    key={item.label}
                    className="justify-start"
                    variant="ghost"
                    render={<Link href={item.href} />}
                    nativeButton={false}
                    onClick={() => setOpen(false)}
                  >
                    <item.Icon data-icon="inline-start" />
                    {item.label}
                  </Button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-2">
              <Button
                className="w-full"
                variant="outline"
                render={<Link href="/about" />}
                nativeButton={false}
                onClick={() => setOpen(false)}
              >
                About
              </Button>
              <Button
                className="w-full"
                render={<Link href="/documentation" />}
                nativeButton={false}
                onClick={() => setOpen(false)}
              >
                Launch Apps
              </Button>
            </div>
          </div>
        </Portal>
      )}
    </div>
  )
}
