import { cn } from "@/lib/utils.js"

function Card({
  className = "",
  size = "default",
  decorations = false,
  children,
  ...props
}) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        "group/card relative flex flex-col gap-4 overflow-hidden rounded-lg bg-card py-4 text-xs/relaxed text-card-foreground ring-1 ring-foreground/10 has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:gap-3 data-[size=sm]:py-3 *:[img:first-child]:rounded-t-lg *:[img:last-child]:rounded-b-lg",
        decorations && "overflow-visible rounded-none",
        className
      )}
      {...props}
    >
      {children}

      {decorations && (
        <div className="absolute -top-[1px] -left-[1px] z-10">
          <div className="relative">
            <div className="absolute top-0 h-[7.87px] w-[1px] rounded-full bg-muted-foreground" />
            <div className="absolute left-0 h-[1px] w-[7.87px] rounded-full bg-muted-foreground" />
          </div>
        </div>
      )}

      {decorations && (
        <div className="absolute -top-[1px] -right-[0px] z-10">
          <div className="relative">
            <div className="absolute top-0 h-[7.87px] w-[1px] rounded-full bg-muted-foreground" />
            <div className="absolute -left-[7px] h-[1px] w-[7.87px] rounded-full bg-muted-foreground" />
          </div>
        </div>
      )}

      {decorations && (
        <div className="absolute -bottom-[0px] -left-[1px] z-10">
          <div className="relative">
            <div className="absolute -top-[7px] h-[7.87px] w-[1px] rounded-full bg-muted-foreground" />
            <div className="absolute left-0 h-[1px] w-[7.87px] rounded-full bg-muted-foreground" />
          </div>
        </div>
      )}

      {decorations && (
        <div className="absolute -right-[0px] -bottom-[0px] z-10">
          <div className="relative">
            <div className="absolute -top-[7px] h-[7.87px] w-[1px] rounded-full bg-muted-foreground" />
            <div className="absolute -left-[7px] h-[1px] w-[7.87px] rounded-full bg-muted-foreground" />
          </div>
        </div>
      )}
    </div>
  )
}

function CardHeader({ className = "", ...props }) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-lg px-4 group-data-[size=sm]/card:px-3 has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-4 group-data-[size=sm]/card:[.border-b]:pb-3",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className = "", ...props }) {
  return (
    <div
      data-slot="card-title"
      className={cn("text-sm font-medium", className)}
      {...props}
    />
  )
}

function CardDescription({ className = "", ...props }) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-xs/relaxed text-muted-foreground", className)}
      {...props}
    />
  )
}

function CardAction({ className = "", ...props }) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className = "", ...props }) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-4 group-data-[size=sm]/card:px-3", className)}
      {...props}
    />
  )
}

function CardFooter({
  className = "",
  background = false,
  children,
  ...props
}) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "mt-auto flex items-center rounded-b-lg p-4 group-data-[size=sm]/card:px-3 group-data-[size=sm]/card:pb-3 [.border-t]:pt-4 group-data-[size=sm]/card:[.border-t]:pt-3",
        background &&
          "relative border-t bg-[repeating-linear-gradient(45deg,var(--card),var(--card)_3px,var(--muted)_3px,var(--muted)_6px)] p-3!",
        className
      )}
      {...props}
    >
      {children}

      {background && (
        <div className="absolute -top-[1px] -left-[1px] z-10">
          <div className="relative">
            <div className="absolute -top-[5.5px] h-[11.80px] w-[1px] rounded-full bg-muted-foreground" />
            <div className="absolute left-0 h-[1px] w-[7.87px] rounded-full bg-muted-foreground" />
          </div>
        </div>
      )}

      {background && (
        <div className="absolute -top-[1px] -right-[0px] z-10">
          <div className="relative">
            <div className="absolute -top-[5.5px] h-[11.80px] w-[1px] rounded-full bg-muted-foreground" />
            <div className="absolute -left-[7px] h-[1px] w-[7.87px] rounded-full bg-muted-foreground" />
          </div>
        </div>
      )}
    </div>
  )
}

Card.displayName = "Card"
CardHeader.displayName = "CardHeader"
CardFooter.displayName = "CardFooter"
CardTitle.displayName = "CardTitle"
CardAction.displayName = "CardAction"
CardDescription.displayName = "CardDescription"
CardContent.displayName = "CardContent"

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
