"use client"

import { useEffect, useRef, useState } from "react"

import {
  ArrowDown01Icon,
  type ArrowDown01IconHandle,
} from "@/components/ui/arrow-down-0-1"
import { BlocksIcon, type BlocksIconHandle } from "@/components/ui/blocks"
import { GripIcon, type GripIconHandle } from "@/components/ui/grip"
import { cn } from "@/lib/utils"

type AnimatedFrameworksProps = {
  cardTitle?: string
  cardDescription?: string
  className?: string
}

const AnimatedFrameworks = ({
  cardTitle = "Universal Compatibility",
  cardDescription = "Works seamlessly with Next.js, React, HTML, Apple, GitHub, OpenAI, and more fits everywhere.",
  className,
}: AnimatedFrameworksProps) => {
  return (
    <div
      className={cn(
        "relative flex h-full min-h-[22rem] flex-col gap-4 overflow-hidden rounded-lg bg-card/95 py-4 text-card-foreground ring-1 ring-border/70 lg:min-h-0",
        className
      )}
    >
      <FrameworkCard />
      <div className="border-t border-border/70 px-4 pt-3 pb-1">
        <div className="text-sm font-semibold text-foreground">{cardTitle}</div>
        <div className="mt-2 text-xs text-muted-foreground">
          {cardDescription}
        </div>
      </div>
    </div>
  )
}

export default AnimatedFrameworks

const FrameworkCard = () => {
  const linePath =
    "M 1 0 v 5 q 0 5 5 5 h 39 q 5 0 5 5 v 71 q 0 5 5 5 h 39 q 5 0 5 5 v 5"

  const [nextJsTransform, setNextJsTransform] = useState("none")
  const [reactTransform, setReactTransform] = useState("none")
  const [htmlTransform, setHtmlTransform] = useState("none")

  const blocksIconRef = useRef<BlocksIconHandle | null>(null)
  const gripIconRef = useRef<GripIconHandle | null>(null)
  const arrowIconRef = useRef<ArrowDown01IconHandle | null>(null)

  useEffect(() => {
    let cancelled = false
    const timeoutIds: number[] = []

    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        const id = window.setTimeout(resolve, ms)
        timeoutIds.push(id)
      })

    const cycleAnimations = async () => {
      const upStyle = "translateY(-3.71px) rotateX(10.71deg) translateZ(20px)"
      const downStyle = "none"

      const transitionDuration = 1100

      const durationOfUpState = 1200
      const delayBetweenCards = 600

      while (!cancelled) {
        setReactTransform(upStyle)
        blocksIconRef.current?.startAnimation()
        await sleep(durationOfUpState)
        if (cancelled) return
        blocksIconRef.current?.stopAnimation()

        setReactTransform(downStyle)
        await sleep(transitionDuration + delayBetweenCards)
        if (cancelled) return

        setNextJsTransform(upStyle)
        gripIconRef.current?.startAnimation()
        await sleep(durationOfUpState)
        if (cancelled) return

        setNextJsTransform(downStyle)
        await sleep(transitionDuration + delayBetweenCards)
        if (cancelled) return

        setHtmlTransform(upStyle)
        arrowIconRef.current?.startAnimation()
        await sleep(durationOfUpState)
        if (cancelled) return
        arrowIconRef.current?.stopAnimation()

        setHtmlTransform(downStyle)
        await sleep(transitionDuration + delayBetweenCards)
      }
    }

    cycleAnimations()

    return () => {
      cancelled = true
      timeoutIds.forEach((id) => window.clearTimeout(id))
    }
  }, [])

  const cardClasses =
    "flex aspect-square items-center justify-center rounded-md border border-border/70 bg-gradient-to-b from-muted/70 to-muted/30 p-4 " +
    "shadow-[0_8px_30px_rgb(0,0,0,0.12)] " +
    "[@media(min-width:320px)]:h-20 [@media(min-width:500px)]:h-36 " +
    "transition-transform duration-1000 ease-out will-change-transform"

  const iconClassName = "text-foreground/85 [@media(min-width:500px)]:size-9"

  return (
    <>
      <div
        className={cn(
          "relative",
          "flex flex-col items-center justify-center gap-1",
          "h-[14.5rem] w-full"
        )}
      >
        <div className="absolute flex h-full w-full items-center justify-center">
          <div className="h-full w-[15rem]">
            <svg
              className="h-full w-full"
              width="100%"
              height="100%"
              viewBox="0 0 100 100"
              fill="none"
            >
              <g
                stroke="currentColor"
                strokeWidth="0.1"
                className="text-foreground/30"
              >
                <path d={linePath} />
              </g>
              <g mask="url(#framework-mask)">
                <circle
                  className="frameworkline framework-line"
                  cx="1"
                  cy="0"
                  r="12"
                  fill="url(#framework-blue-grad)"
                >
                  <animateMotion
                    dur="6s"
                    repeatCount="indefinite"
                    path={linePath}
                  />
                </circle>
              </g>
              <defs>
                <mask id="framework-mask">
                  <path d={linePath} strokeWidth="0.3" stroke="white" />
                </mask>
                <radialGradient id="framework-blue-grad" fx="1">
                  <stop offset="0%" stopColor={"#c7943d"} />
                  <stop offset="100%" stopColor="transparent" />
                </radialGradient>
              </defs>
            </svg>
          </div>
        </div>
        <div
          className={cn(
            "flex items-center justify-center gap-4",
            "[perspective:1000px] [transform-style:preserve-3d]"
          )}
        >
          <div className={cardClasses} style={{ transform: reactTransform }}>
            <BlocksIcon
              ref={blocksIconRef}
              size={36}
              className={iconClassName}
            />
          </div>
          <div className={cardClasses} style={{ transform: nextJsTransform }}>
            <GripIcon ref={gripIconRef} size={36} className={iconClassName} />
          </div>
          <div className={cardClasses} style={{ transform: htmlTransform }}>
            <ArrowDown01Icon
              ref={arrowIconRef}
              size={36}
              className={iconClassName}
            />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-3 w-full bg-gradient-to-t from-card to-transparent" />
      </div>
    </>
  )
}
