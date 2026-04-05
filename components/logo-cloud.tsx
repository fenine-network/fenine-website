import { InfiniteSlider } from "@/components/ui/infinite-slider"
import { Badge } from "@/components/ui/badge"
import { HyperText } from "@/components/ui/hyper-text"

export function LogoCloud() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 md:py-20">
      <div className="mb-8 space-y-2">
        <Badge variant="outline">INTEGRATION LAYER</Badge>
        <HyperText
          as="h2"
          startOnView
          preserveCase
          duration={900}
          className="py-0 text-2xl font-semibold tracking-wide text-foreground md:text-3xl"
        >
          COMPANIES WE COLLABORATE WITH
        </HyperText>
        <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Fenine integrates across explorer tooling, bridge rails, validator
          operations, and infrastructure ecosystems for production-ready
          governance and settlement.
        </p>
      </div>

      <div className="overflow-hidden border border-border/80 bg-background/90 p-3">
        <div className="overflow-hidden mask-[linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] py-2">
          <InfiniteSlider gap={40} reverse speed={80} speedOnHover={28}>
            {logos.map((logo) => (
              <img
                alt={logo.alt}
                className="pointer-events-none h-4 select-none md:h-5 dark:brightness-0 dark:invert"
                height="auto"
                key={`logo-${logo.alt}`}
                loading="lazy"
                src={logo.src}
                width="auto"
              />
            ))}
          </InfiniteSlider>
        </div>
      </div>
    </section>
  )
}

const logos = [
  {
    src: "https://storage.efferd.com/logo/github-wordmark.svg",
    alt: "GitHub Logo",
  },
  {
    src: "https://storage.efferd.com/logo/vercel-wordmark.svg",
    alt: "Vercel Logo",
  },
  {
    src: "https://storage.efferd.com/logo/openai-wordmark.svg",
    alt: "OpenAI Logo",
  },
  {
    src: "https://storage.efferd.com/logo/claude-wordmark.svg",
    alt: "Claude AI Logo",
  },
  {
    src: "https://storage.efferd.com/logo/supabase-wordmark.svg",
    alt: "Supabase Logo",
  },
  {
    src: "https://storage.efferd.com/logo/turso-wordmark.svg",
    alt: "Turso Logo",
  },
  {
    src: "https://storage.efferd.com/logo/nvidia-wordmark.svg",
    alt: "Nvidia Logo",
  },
  {
    src: "https://storage.efferd.com/logo/clerk-wordmark.svg",
    alt: "Clerk Logo",
  },
]
