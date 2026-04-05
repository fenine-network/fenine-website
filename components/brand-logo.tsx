"use client"

import { useId } from "react"

import { cn } from "@/lib/utils"

type BrandLogoProps = {
  className?: string
  priority?: boolean
}

export function BrandLogo({ className }: BrandLogoProps) {
  const maskId = `fenine-cutouts-${useId().replace(/:/g, "")}`

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      role="img"
      aria-label="Fenine"
      className={cn("h-6 w-6 text-[#151515] dark:text-[#f7f6f2]", className)}
    >
      <defs>
        <mask id={maskId}>
          <rect width="100" height="100" fill="white" />
          <line
            x1="7.03"
            y1="7.03"
            x2="17"
            y2="17"
            stroke="black"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M 12 24 A 12 12 0 0 1 24 12"
            fill="none"
            stroke="black"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <rect x="33" y="10.25" width="5" height="1.5" fill="black" />
        </mask>
      </defs>

      <g mask={`url(#${maskId})`} fill="currentColor">
        <rect x="76" y="0" width="24" height="24" />
        <rect x="32" y="76" width="24" height="24" />
        <path d="M 0 100 V 24 A 24 24 0 0 1 24 0 H 68 V 24 H 24 V 38 H 56 L 76 76 V 38 H 100 V 100 H 76 L 56 62 H 24 V 100 Z" />
      </g>
    </svg>
  )
}
