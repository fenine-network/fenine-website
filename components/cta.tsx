"use client"

import Link from "next/link"

import { ArrowRightIcon } from "@phosphor-icons/react"

import { DecorIcon } from "@/components/ui/decor-icon"
import { Button } from "@/components/ui/button"

export function CallToAction() {
  return (
    <div className="relative mx-auto flex w-full max-w-3xl flex-col justify-between gap-y-4 border-y px-4 py-8 dark:bg-[radial-gradient(35%_80%_at_25%_0%,--theme(--color-foreground/.08),transparent)]">
      <DecorIcon className="size-4" position="top-left" />
      <DecorIcon className="size-4" position="top-right" />
      <DecorIcon className="size-4" position="bottom-left" />
      <DecorIcon className="size-4" position="bottom-right" />

      <div className="pointer-events-none absolute -inset-y-6 -left-px w-px border-l" />
      <div className="pointer-events-none absolute -inset-y-6 -right-px w-px border-r" />

      <div className="absolute top-0 left-1/2 -z-10 h-full border-l border-dashed" />

      <h2 className="text-center text-xl font-semibold md:text-3xl">
        Join Fenine Governance Today
      </h2>
      <p className="text-center text-sm font-medium text-balance text-muted-foreground md:text-base">
        Participate in FPoS governance, validator coordination, and transparent
        reward operations with production-ready consensus infrastructure.
      </p>

      <div className="flex items-center justify-center gap-2">
        <Button
          variant="outline"
          render={<Link href="/documentation" />}
          nativeButton={false}
        >
          Read Docs
        </Button>
        <Button render={<Link href="/governance" />} nativeButton={false}>
          Explore Governance
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
      </div>
    </div>
  )
}
