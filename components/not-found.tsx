"use client"

import Link from "next/link"

import { FullWidthDivider } from "@/components/ui/full-width-divider"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty"
import { CompassIcon, HouseIcon } from "@phosphor-icons/react"

export function NotFoundPage() {
  return (
    <div className="flex w-full items-center justify-center overflow-hidden">
      <div className="relative flex min-h-[70vh] w-full max-w-6xl items-center justify-center border-x">
        <div className="relative w-full py-8">
          <FullWidthDivider position="top" />
          <Empty>
            <EmptyHeader>
              <EmptyTitle className="font-mono text-8xl font-black">
                404
              </EmptyTitle>
              <EmptyDescription>
                The page you are looking for might have been moved or no longer
                exists.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <div className="flex gap-2">
                <Button render={<Link href="/" />} nativeButton={false}>
                  <HouseIcon data-icon="inline-start" />
                  Go Home
                </Button>

                <Button
                  variant="outline"
                  render={<Link href="/governance" />}
                  nativeButton={false}
                >
                  <CompassIcon data-icon="inline-start" />
                  Explore Governance
                </Button>
              </div>
            </EmptyContent>
          </Empty>
          <FullWidthDivider position="bottom" />
        </div>
      </div>
    </div>
  )
}
