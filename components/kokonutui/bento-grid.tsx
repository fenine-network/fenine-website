"use client"

import Image from "next/image"
import { CircuitryIcon, ShieldCheckIcon } from "@phosphor-icons/react"

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/optics/card"

const highlights = [
  {
    title: "Deterministic Finality",
    description:
      "In-turn sealing and strict verification rules keep block finality predictable.",
    label: "Consensus",
    Icon: CircuitryIcon,
  },
  {
    title: "Validator Safety",
    description:
      "Authorized signer checks and signature validation secure every finalized block.",
    label: "Security",
    Icon: ShieldCheckIcon,
  },
]

export default function BentoGrid() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
      <Card
        decorations
        className="bg-card/95 text-card-foreground ring-border/70"
      >
        <CardHeader className="border-b border-border/70 pb-3">
          <CardTitle className="text-base leading-snug font-semibold text-foreground">
            Fenine Consensus Block Flow
          </CardTitle>
        </CardHeader>
        <CardContent className="py-4">
          <div className="mx-auto overflow-hidden border border-border/80 bg-background/80">
            <Image
              src="/icons/block-fenine.svg"
              alt="Fenine consensus block flow diagram"
              width={1000}
              height={700}
              className="h-auto w-full object-contain"
              priority={false}
            />
          </div>
        </CardContent>
        <CardFooter
          background
          className="justify-start border-border/70 text-xs tracking-wide text-muted-foreground"
        >
          Protocol Visualization
        </CardFooter>
      </Card>

      <div className="grid gap-4">
        {highlights.map((item) => (
          <Card
            key={item.title}
            decorations
            className="h-full bg-card/95 text-card-foreground ring-border/70"
          >
            <CardHeader className="border-b border-border/70 pb-3">
              <CardTitle className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                <item.Icon className="size-4" />
                {item.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="grow py-4 text-xs leading-relaxed text-muted-foreground">
              {item.description}
            </CardContent>
            <CardFooter
              background
              className="justify-start border-border/70 text-xs tracking-wide text-muted-foreground"
            >
              {item.label}
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
