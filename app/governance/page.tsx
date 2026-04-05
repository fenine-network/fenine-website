import type { Metadata } from "next"

import { CallToAction } from "@/components/cta"
import { ButtonLink } from "@/components/site/button-link"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { HyperText } from "@/components/ui/hyper-text"
import { Separator } from "@/components/ui/separator"

export const metadata: Metadata = {
  title: "Governance | Fenine Network",
  description:
    "Fenine governance powered by FPoS: deterministic in-turn validation, epoch system transactions, snapshot checkpoints, and dynamic reward control.",
}

const strengths = [
  {
    title: "Deterministic Single-Leader Finality",
    description:
      "Fenine enforces in-turn sealing only. Out-of-turn signatures are rejected, so block leadership is predictable and consensus safety is explicit.",
    },
  {
    title: "Contract-Managed Validator Layer",
    description:
      "Validator updates are executed via system transactions at epoch boundaries, allowing governance logic to live in transparent contract flows.",
    },
  {
    title: "Latched Reward Integrity",
    description:
      "Block rewards are latched from parent state to prevent same-block reward mutation and preserve deterministic execution across builders and verifiers.",
  },
  {
    title: "Operational Observability",
    description:
      "Consensus metrics and snapshot checkpoints provide operators with direct insight into sealing behavior, epoch transitions, and signer health.",

  },
]

const stack = [
  {
    layer: "Consensus Core",
    points: [
      "Fenine PoA engine with FPoS governance model",
      "In-turn signer scheduling from ordered snapshot set",
      "Strict header validation (timestamp, signature, mix digest, uncle hash)",
    ],
  },
  {
    layer: "Epoch Execution Layer",
    points: [
      "System transactions for validator updates and reward distribution",
      "RewardManager sync transaction for state visibility",
      "Transparent on-chain reward flow via contract calldata + value",
    ],
  },
  {
    layer: "State & Snapshot Layer",
    points: [
      "In-memory snapshot/signature caches for fast verification",
      "Checkpoint snapshots written every 1024 blocks",
      "Genesis extraData signer parsing and deterministic signer ordering",
    ],
  },
  {
    layer: "Operator & Monitoring",
    points: [
      "Operator runbooks for genesis, startup, key management, and monitoring",
      "Prometheus/Grafana guidance in consensus docs",
      "RPC namespace exposure for fenine-specific methods",
    ],
  },
]

const governanceRules = [
  {
    title: "Who can seal",
    body: "Only authorized signers from snapshot can seal blocks. Unauthorized or out-of-turn signers are rejected.",
  },
  {
    title: "When rewards move",
    body: "Non-epoch blocks mint latched block rewards to FeeRecorder. Epoch blocks route distribution through system transactions.",
  },
  {
    title: "How validator set evolves",
    body: "Validator candidate updates run at epoch boundary before reward distribution, preserving deterministic ordering.",
  },
  {
    title: "Failure behavior",
    body: "Missing parent state, invalid signature, malformed reward payload, or consensus rule mismatch causes block rejection.",
  },
]

export default function GovernancePage() {
  return (
    <main>
      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <Badge variant="outline">Governance</Badge>
        <HyperText
          as="h1"
          startOnView
          preserveCase
          duration={900}
          className="mt-4 max-w-5xl py-0 text-3xl font-semibold tracking-wide text-foreground md:text-5xl"
        >
          FPOS GOVERNANCE BUILT FOR DETERMINISTIC FINALITY
        </HyperText>
        <p className="mt-5 max-w-4xl text-sm leading-relaxed text-muted-foreground">
          Fenine governance is executed through consensus-critical rules, epoch
          system transactions, and contract-based validator coordination. It
          combines predictable block leadership with transparent reward and
          validator state transitions.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <ButtonLink href="/documentation" size="sm">
            Read Docs
          </ButtonLink>
          <ButtonLink href="/blog" variant="outline" size="sm">
            Read Governance Articles
          </ButtonLink>
        </div>
      </section>

      <Separator />

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <div className="mb-8 space-y-2">
          <Badge variant="secondary">Why FPoS</Badge>
          <h2 className="text-2xl font-semibold tracking-wide text-foreground md:text-3xl">
            Core strengths
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {strengths.map((item) => (
            <Card key={item.title}>
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground"></p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-y border-border/80 bg-muted/20">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 md:py-20">
          <div className="mb-8 space-y-2">
            <Badge variant="secondary">Stack</Badge>
            <h2 className="text-2xl font-semibold tracking-wide text-foreground md:text-3xl">
              Fenine governance stack
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {stack.map((layer) => (
              <Card key={layer.layer}>
                <CardHeader>
                  <CardTitle>{layer.layer}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-2 text-xs text-muted-foreground">
                  {layer.points.map((point) => (
                    <p key={point}>• {point}</p>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <div className="mb-8 space-y-2">
          <Badge variant="secondary">Rules</Badge>
          <h2 className="text-2xl font-semibold tracking-wide text-foreground md:text-3xl">
            Consensus governance guarantees
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {governanceRules.map((rule) => (
            <Card key={rule.title}>
              <CardHeader>
                <CardTitle>{rule.title}</CardTitle>
                <CardDescription>{rule.body}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6 md:pb-20">
        <CallToAction />
      </section>
    </main>
  )
}
