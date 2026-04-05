import { ButtonLink } from "@/components/site/button-link"
import { CallToAction } from "@/components/cta"
import BentoGrid from "@/components/kokonutui/bento-grid"
import CurrencyTransfer from "@/components/kokonutui/currency-transfer"
import { LogoCloud } from "@/components/logo-cloud"
import { HeroPixelBlast } from "@/components/site/hero-pixel-blast"
import { GeistPixelTriangle } from "geist/font/pixel"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/optics/card"
import AnimatedBadge from "@/components/ui/animated-badge"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import AnimatedFrameworks from "@/components/ui/animated-frameworks"
import { HyperText } from "@/components/ui/hyper-text"
import { LogoTimeline, type LogoItem } from "@/components/ui/logo-timeline"
import { Separator } from "@/components/ui/separator"

const sellingPoints = [
  {
    title: "Democratic Consensus",
    description:
      "Every participant has an equal voice in network decisions, ensuring fair and transparent governance.",
    label: "Consensus",
  },
  {
    title: "Verified Security",
    description:
      "Cryptographically secure voting and staking mechanisms protect the integrity of every block and proposal.",
    label: "Security",
  },
  {
    title: "Distributed Network",
    description:
      "A decentralized architecture removes single points of failure and keeps consensus resilient across the network.",
    label: "Infrastructure",
  },
]

const flow = [
  {
    step: "Sustainability",
    title: "Green Energy FPoS",
    text: "Finality Proof of Stake dramatically reduces energy use compared with Proof of Work mining models.",
  },
  {
    step: "Performance",
    title: "Lightning Fast",
    text: "The network is designed for high throughput with near-instant finality and responsive confirmation times.",
  },
  {
    step: "Scalability",
    title: "Infinitely Scalable",
    text: "Fenine is built for horizontal growth so performance remains stable as users and applications increase.",
  },
  {
    step: "Reliability",
    title: "Enterprise Security",
    text: "Validators are economically aligned through staking and governance rules for reliable, production-grade operations.",
  },
  {
    step: "Efficiency",
    title: "Minimal Fees",
    text: "Efficient consensus and execution reduce costs, making micro-transactions and consumer use cases more viable.",
  },
  {
    step: "Throughput",
    title: "High Performance",
    text: "The protocol is optimized for consistently low latency and strong throughput under real network load.",
  },
]

const networkStats = [
  { value: "10k+", label: "Active Users" },
  { value: "$100M+", label: "Total Value Locked" },
  { value: "50+", label: "Partner Projects" },
]

const technologyMetrics = [
  {
    label: "Consensus Algorithm",
    value: "FPoS",
    detail: "Finality Proof of Stake",
  },
  {
    label: "TPS (Tx Per Second)",
    value: "1000+",
    detail: "High throughput performance",
  },
  {
    label: "Average Gas Price",
    value: "$0.0001",
    detail: "Near-zero transaction fees",
  },
  {
    label: "Block Completion Time",
    value: "<1s",
    detail: "Near-instant finality",
  },
]

const ecosystemTimelineItems: LogoItem[] = [
  {
    label: "Validator Hub",
    icon: "validator",
    animationDelay: -45,
    animationDuration: 45,
    row: 1,
  },
  {
    label: "Node Infrastructure",
    icon: "infra",
    animationDelay: -30,
    animationDuration: 45,
    row: 1,
  },
  {
    label: "Protocol SDK",
    icon: "sdk",
    animationDelay: -15,
    animationDuration: 45,
    row: 1,
  },
  {
    label: "Wallet Integrations",
    icon: "wallet",
    animationDelay: -50,
    animationDuration: 50,
    row: 2,
  },
  {
    label: "Liquidity Rails",
    icon: "liquidity",
    animationDelay: -33,
    animationDuration: 50,
    row: 2,
  },
  {
    label: "Bridge Connectivity",
    icon: "bridge",
    animationDelay: -16,
    animationDuration: 50,
    row: 2,
  },
  {
    label: "Explorer & Analytics",
    icon: "analytics",
    animationDelay: -48,
    animationDuration: 48,
    row: 3,
  },
  {
    label: "Data Layer",
    icon: "data",
    animationDelay: -32,
    animationDuration: 48,
    row: 3,
  },
  {
    label: "Community Guild",
    icon: "community",
    animationDelay: -16,
    animationDuration: 48,
    row: 3,
  },
  {
    label: "Global Expansion",
    icon: "global",
    animationDelay: -52,
    animationDuration: 52,
    row: 4,
  },
  {
    label: "Governance Flow",
    icon: "governance",
    animationDelay: -35,
    animationDuration: 52,
    row: 4,
  },
  {
    label: "Network Telemetry",
    icon: "network",
    animationDelay: -18,
    animationDuration: 52,
    row: 4,
  },
]

const heroHighlights = [
  "Built on Finality Proof of Stake (FPoS)",
  "Democratic consensus through distributed decision-making",
  "Real-world collective impact through aligned participation",
  "Environmentally responsible and high-performance architecture",
]

const faqs = [
  {
    id: "f-1",
    q: "What is Finality Proof of Stake (FPoS)?",
    a: "Finality Proof of Stake is a consensus model where token holders vote for trusted validators who secure the network, validate transactions, and finalize blocks efficiently.",
  },
  {
    id: "f-2",
    q: "Can users participate without dedicated hardware?",
    a: "Yes. Virtual mining through staking enables participation from any device, while physical mining hardware is an additional path for infrastructure contributors.",
  },
  {
    id: "f-3",
    q: "How does gas fee redistribution work?",
    a: "Transaction gas fees are redistributed across validators and delegators, creating a sustainable incentive system for both security and participation.",
  },
]

export default function Page() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-border/80">
        <HeroPixelBlast />
        <div className="relative mx-auto w-full max-w-[1380px] px-4 py-12 sm:px-6 md:py-16 xl:px-8">
          <div className="max-w-3xl space-y-6 text-foreground">
            <AnimatedBadge
              text="VISION"
              color="#f59e0b"
              href="/documentation"
            />
            <HyperText
              as="h1"
              startOnView
              animateOnHover
              animateOnClick
              preserveCase
              duration={900}
              letterClassName={GeistPixelTriangle.className}
              className={`${GeistPixelTriangle.className} py-0 text-left text-3xl leading-tight tracking-[-0.03em] text-foreground md:text-5xl`}
            >
              Building Democracy & Trust through Collective Action
            </HyperText>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              Fenine Network unites people around shared values and ideology,
              mining our collective potential to achieve real, lasting impact —
              forging a society rooted in justice, transparency, and trust.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <ButtonLink href="/documentation" variant="default" size="lg">
                Become Validators
              </ButtonLink>
              <ButtonLink href="/about" variant="outline" size="lg">
                Learn More
              </ButtonLink>
            </div>
            <div className="grid gap-x-5 gap-y-2 text-xs text-muted-foreground sm:grid-cols-2">
              {heroHighlights.map((item) => (
                <p
                  key={item}
                  className="flex items-start gap-2 leading-relaxed"
                >
                  <span className="mt-1.5 size-1.5 shrink-0 bg-primary" />
                  <span>{item}</span>
                </p>
              ))}
            </div>
            <div className="grid gap-3 pt-1 sm:grid-cols-3">
              {networkStats.map((item) => (
                <div
                  key={item.label}
                  className="border border-border/80 bg-background/80 px-3 py-3"
                >
                  <p className="text-base font-semibold text-foreground">
                    {item.value}
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <div className="mb-8 space-y-2">
          <Badge variant="outline">CONSENSUS</Badge>
          <HyperText
            as="h2"
            startOnView
            preserveCase
            duration={900}
            className="py-0 text-2xl font-semibold tracking-wide text-foreground md:text-3xl"
          >
            CONSENSUS NETWORK
          </HyperText>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Building democratic consensus through distributed decision-making.
            Every voice matters, and every vote counts.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {sellingPoints.map((point) => (
            <Card
              key={point.title}
              decorations
              className="h-full bg-card/95 text-card-foreground ring-border/70"
            >
              <CardHeader className="border-b border-border/70 pb-4">
                <CardTitle className="text-base leading-snug font-semibold text-foreground">
                  {point.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="grow py-5 text-sm leading-relaxed text-muted-foreground">
                {point.description}
              </CardContent>
              <CardFooter
                background
                className="justify-start border-border/70 text-xs tracking-wide text-muted-foreground"
              >
                {point.label}
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-6">
          <BentoGrid />
        </div>
      </section>

      <Separator />

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <div className="mb-8 space-y-2">
          <Badge variant="outline">WHY FENINE</Badge>
          <HyperText
            as="h2"
            startOnView
            preserveCase
            duration={900}
            className="py-0 text-2xl font-semibold tracking-wide text-foreground md:text-3xl"
          >
            WHY FENINE?
          </HyperText>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Built on Finality Proof of Stake (FPoS), Fenine combines
            sustainability with high performance for production-grade blockchain
            applications.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {flow.map((item) => (
            <Card
              key={item.step}
              decorations
              className="h-full bg-card/95 text-card-foreground ring-border/70"
            >
              <CardHeader className="border-b border-border/70 pb-4">
                <CardTitle className="text-base leading-snug font-semibold text-foreground">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="grow py-5 text-sm leading-relaxed text-muted-foreground">
                {item.text}
              </CardContent>
              <CardFooter
                background
                className="justify-start border-border/70 text-xs tracking-wide text-muted-foreground"
              >
                {item.step}
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <LogoCloud />

      <section className="border-y border-border/80 bg-muted/20 py-10">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <Badge variant="outline">GOVERNANCE</Badge>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
            Explore Fenine governance primitives: validator coordination,
            epoch-based reward distribution, and contract-managed consensus
            state transitions designed for transparent finality.
          </p>
          <div className="mt-6 overflow-hidden rounded-lg border border-border/80 bg-background">
            <LogoTimeline
              items={ecosystemTimelineItems}
              height="h-[340px] sm:h-[420px] lg:h-[460px]"
              iconSize={14}
              showRowSeparator
              className="bg-background"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <div className="mb-8 space-y-2">
          <Badge variant="outline">TECHNOLOGY</Badge>
          <HyperText
            as="h2"
            startOnView
            preserveCase
            duration={900}
            className="py-0 text-2xl font-semibold tracking-wide text-foreground md:text-3xl"
          >
            TECHNOLOGY STACK
          </HyperText>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Built on high-performance blockchain primitives with finality-first
            architecture and builder-ready integrations.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {technologyMetrics.map((item) => (
              <Card
                key={item.label}
                decorations
                className="h-full bg-card/95 text-card-foreground ring-border/70"
              >
                <CardHeader className="border-b border-border/70 pb-3">
                  <CardTitle className="text-sm font-semibold text-foreground">
                    {item.label}
                  </CardTitle>
                </CardHeader>
                <CardContent className="grow py-4">
                  <p className="text-xl font-semibold text-foreground">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {item.detail}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <AnimatedFrameworks
            className="bg-card/95 text-card-foreground"
            cardTitle="Validator & Infrastructure Compatibility"
            cardDescription="Designed to work across validator operations, wallet access, and cross-chain bridge connectivity with enterprise-ready reliability."
          />
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <div className="grid gap-8 md:grid-cols-[1fr_420px] md:items-center">
          <div className="space-y-4">
            <Badge variant="outline">FEN FLOW</Badge>
            <HyperText
              as="h2"
              startOnView
              preserveCase
              duration={900}
              className="py-0 text-2xl font-semibold tracking-wide text-foreground md:text-3xl"
            >
              FEN CURRENCY FLOW + STAKING RAILS
            </HyperText>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              FEN is the native currency of Fenine Network. This flow shows how
              users move from on-ramp transfer into FEN balance, then route that
              balance into staking participation under the FPoS governance
              economy.
            </p>
            <div className="grid gap-2 text-xs text-muted-foreground sm:grid-cols-2">
              <p>
                • Real-time USD to FEN conversion status and completion state
              </p>
              <p>• FEN wallet address mapping for source and destination</p>
              <p>• Staking-ready FEN balance handoff after transfer finality</p>
              <p>• Native asset flow designed for governance participation</p>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              <ButtonLink href="/governance" size="sm">
                Explore FEN Governance
              </ButtonLink>
              <ButtonLink href="/documentation" variant="outline" size="sm">
                Read FEN Integration Docs
              </ButtonLink>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <CurrencyTransfer />
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-[1.2fr_0.8fr] md:py-20">
        <div className="space-y-4">
          <Badge variant="outline">FPoS</Badge>
          <HyperText
            as="h2"
            startOnView
            preserveCase
            duration={1000}
            className="py-0 text-2xl font-semibold tracking-wide text-foreground md:text-3xl"
          >
            FINALITY PROOF OF STAKE EXPLAINED
          </HyperText>
          <p className="text-sm text-muted-foreground">
            FPoS achieves both democracy and efficiency. Token holders vote for
            trusted validators who secure the network and finalize transactions
            with sustainable resource usage.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <ButtonLink href="/documentation" variant="default" size="sm">
              Read Technical Documentation
            </ButtonLink>
            <ButtonLink href="/about" variant="outline" size="sm">
              Explore Fenine Vision
            </ButtonLink>
          </div>
        </div>

        <Accordion>
          {faqs.map((item) => (
            <AccordionItem key={item.id}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6 md:pb-20">
        <CallToAction />
      </section>
    </main>
  )
}
