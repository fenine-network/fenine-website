"use client"

import Image from "next/image"
import Link from "next/link"
import { useMemo, useState } from "react"
import {
  ArrowSquareOutIcon,
  ArrowsLeftRightIcon,
  BookOpenIcon,
  CaretDownIcon,
  CompassToolIcon,
} from "@phosphor-icons/react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type ResourceItem = {
  title: string
  description: string
  href: string
  imageLightSrc: string
  imageDarkSrc: string
  imageAlt: string
  Icon: React.ComponentType<{ className?: string }>
}

const resourceItems: ResourceItem[] = [
  {
    title: "Blockchain Explorer",
    description:
      "Inspect blocks, transactions, validator activity, and network telemetry across the Fenine chain.",
    href: "#",
    imageLightSrc: "/icons/nav-bg1.svg",
    imageDarkSrc: "/icons/nav-bg1-dark.svg",
    imageAlt: "Explorer abstract geometric line illustration",
    Icon: CompassToolIcon,
  },
  {
    title: "Bridge",
    description:
      "Move assets across connected rails with deterministic finality checkpoints and on-chain state visibility.",
    href: "#",
    imageLightSrc: "/icons/nav-bg2.svg",
    imageDarkSrc: "/icons/nav-bg2-dark.svg",
    imageAlt: "Bridge abstract line stream illustration",
    Icon: ArrowsLeftRightIcon,
  },
  {
    title: "Documentation",
    description:
      "Read protocol architecture, FPoS governance rules, validator operations, and integration references.",
    href: "/documentation",
    imageLightSrc: "/icons/nav-bg3.svg",
    imageDarkSrc: "/icons/nav-bg3-dark.svg",
    imageAlt: "Documentation abstract elegant geometric illustration",
    Icon: BookOpenIcon,
  },
]

export function NavResourcesDropdown() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeItem = useMemo(() => resourceItems[activeIndex], [activeIndex])

  return (
    <div className="group/nav-dropdown relative">
      <Button size="sm" variant="ghost">
        Resources
        <CaretDownIcon data-icon="inline-end" />
      </Button>

      <div className="pointer-events-none absolute top-full left-1/2 z-50 w-[520px] -translate-x-1/2 pt-2 opacity-0 transition duration-150 group-focus-within/nav-dropdown:pointer-events-auto group-focus-within/nav-dropdown:opacity-100 group-hover/nav-dropdown:pointer-events-auto group-hover/nav-dropdown:opacity-100">
        <div className="overflow-hidden rounded-xl border border-border/80 bg-background/96 shadow-[0_8px_30px_rgb(0_0_0_/_0.16)] backdrop-blur-sm">
          <div className="grid grid-cols-[215px_1fr] gap-0">
            <div className="border-r border-border/80 p-2">
              <div className="grid gap-1">
                {resourceItems.map((item, index) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    className={cn(
                      "rounded-md border px-3 py-2 transition-colors",
                      activeIndex === index
                        ? "border-border bg-muted/35"
                        : "border-transparent hover:border-border/70 hover:bg-muted/20"
                    )}
                  >
                    <p className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
                      <item.Icon className="size-4" />
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href={activeItem.href}
              className="group/preview relative grid grid-rows-[auto_auto_1fr] bg-muted/10 p-3"
            >
              <div className="mb-2 flex items-start justify-between gap-2">
                <p className="text-sm font-medium text-foreground">
                  {activeItem.title}
                </p>
                <ArrowSquareOutIcon className="size-4 shrink-0 text-muted-foreground transition-colors group-hover/preview:text-foreground" />
              </div>
              <p className="mb-3 text-xs leading-relaxed text-muted-foreground">
                {activeItem.description}
              </p>

              <div className="h-full overflow-hidden rounded-lg border border-border/70 bg-background/60 p-1">
                <Image
                  src={activeItem.imageLightSrc}
                  alt={activeItem.imageAlt}
                  width={320}
                  height={200}
                  className="h-full min-h-[130px] w-full object-cover dark:hidden"
                />
                <Image
                  src={activeItem.imageDarkSrc}
                  alt={activeItem.imageAlt}
                  width={320}
                  height={200}
                  className="hidden h-full min-h-[130px] w-full object-cover dark:block"
                />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
