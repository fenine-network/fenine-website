"use client"

import { ArrowDownIcon, ArrowUpIcon, InfoIcon } from "lucide-react"
import { motion } from "motion/react"
import { useEffect, useMemo, useState } from "react"

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/optics/card"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

type TransferFrame = {
  id: string
  fromAmount: string
  fromSymbol: string
  fromAddress: string
  toAmount: string
  toSymbol: string
  toAddress: string
  rate: string
}

const frames: TransferFrame[] = [
  {
    id: "frame-1",
    fromAmount: "500.00",
    fromSymbol: "USDT",
    fromAddress: "0x4fd2...e91b",
    toAmount: "500.00",
    toSymbol: "FEN",
    toAddress: "0xa91c...4d72",
    rate: "1 USDT = 1 FEN",
  },
  {
    id: "frame-2",
    fromAmount: "1200.00",
    fromSymbol: "USDT",
    fromAddress: "0x89d1...ae2c",
    toAmount: "1200.00",
    toSymbol: "FEN",
    toAddress: "0x17cb...990f",
    rate: "1 USDT = 1 FEN",
  },
  {
    id: "frame-3",
    fromAmount: "850.00",
    fromSymbol: "USDT",
    fromAddress: "0x29a7...b6d4",
    toAmount: "850.00",
    toSymbol: "FEN",
    toAddress: "0xcc2a...17b3",
    rate: "1 USDT = 1 FEN",
  },
]

const LOOP_MS = 4800
const COMPLETE_AFTER_MS = 1400

function shortHash(value: string) {
  return `${value.slice(0, 6)}...${value.slice(-4)}`
}

function CurrencyBadge({ symbol }: { symbol: string }) {
  return (
    <span className="inline-flex h-7 w-7 items-center justify-center border border-border/70 bg-background text-xs font-semibold text-foreground">
      {symbol}
    </span>
  )
}

export default function CurrencyTransfer() {
  const [index, setIndex] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)

  const frame = useMemo(() => frames[index % frames.length], [index])

  useEffect(() => {
    const completeTimer = window.setTimeout(() => {
      setIsCompleted(true)
    }, COMPLETE_AFTER_MS)

    const rotateTimer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % frames.length)
      setIsCompleted(false)
    }, LOOP_MS)

    return () => {
      window.clearTimeout(completeTimer)
      window.clearTimeout(rotateTimer)
    }
  }, [index])

  return (
    <Card
      decorations
      className="h-full w-full max-w-md bg-card/95 text-card-foreground ring-border/70"
    >
      <CardHeader className="border-b border-border/70 pb-3">
        <CardTitle className="text-sm leading-snug font-semibold text-foreground">
          USDT to FEN Transfer
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4 py-4 text-xs text-muted-foreground">
        <div className="flex items-center justify-center pb-2">
          <div className="w-full max-w-[280px]">
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className={cn(
                "inline-flex w-full items-center justify-center gap-2 border px-3 py-1 text-[11px] font-medium tracking-wide",
                isCompleted
                  ? "border-emerald-500/70 bg-emerald-500/10 text-emerald-500"
                  : "border-border/70 bg-background text-foreground"
              )}
            >
              <span
                className={cn(
                  "size-1.5 bg-current",
                  isCompleted ? "opacity-100" : "animate-pulse"
                )}
              />
              {isCompleted ? "TRANSFER COMPLETED" : "PROCESSING TRANSFER"}
            </motion.div>
            <div className="mt-1 h-1 w-full border border-border/60 bg-background">
              <motion.div
                key={frame.id}
                className="h-full bg-primary"
                initial={{ width: "0%" }}
                animate={{ width: isCompleted ? "100%" : "78%" }}
                transition={{
                  duration: isCompleted ? 0.35 : 1.1,
                  ease: "easeOut",
                }}
              />
            </div>
          </div>
        </div>

        <motion.div
          key={`${frame.id}-from`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="border border-border/70 bg-background p-2.5"
        >
          <p className="mb-1.5 inline-flex items-center gap-1 text-[11px] text-muted-foreground">
            <ArrowUpIcon className="h-3 w-3" />
            From
          </p>
          <div className="flex items-center gap-2.5">
            <CurrencyBadge symbol={frame.fromSymbol} />
            <div>
              <p className="text-sm font-semibold text-foreground">
                {frame.fromAmount} {frame.fromSymbol}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {shortHash(frame.fromAddress)}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          key={`${frame.id}-to`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.05 }}
          className="border border-border/70 bg-background p-2.5"
        >
          <p className="mb-1.5 inline-flex items-center gap-1 text-[11px] text-muted-foreground">
            <ArrowDownIcon className="h-3 w-3" />
            To
          </p>
          <div className="flex items-center gap-2.5">
            <CurrencyBadge symbol={frame.toSymbol} />
            <div>
              <p className="text-sm font-semibold text-foreground">
                {frame.toAmount} {frame.toSymbol}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {shortHash(frame.toAddress)}
              </p>
            </div>
          </div>
        </motion.div>
      </CardContent>

      <CardFooter
        background
        className="flex items-center justify-between border-border/70 text-[11px] text-muted-foreground"
      >
        <span>{frame.rate}</span>
        <Tooltip>
          <TooltipTrigger>
            <InfoIcon className="h-3.5 w-3.5 transition-colors hover:text-foreground" />
          </TooltipTrigger>
          <TooltipContent>
            <p className="text-xs">
              {isCompleted
                ? "Conversion synced and ready for staking allocation."
                : "Waiting finality before staking allocation."}
            </p>
          </TooltipContent>
        </Tooltip>
      </CardFooter>
    </Card>
  )
}
