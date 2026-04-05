import type { Metadata } from "next"

import PhotonBeam from "@/components/ui/photon-beam"
import { ButtonLink } from "@/components/site/button-link"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export const metadata: Metadata = {
  title: "About | Fenine Network",
  description:
    "Discover the vision, mission, and FPoS consensus foundation behind Fenine Network.",
}

const values = [
  {
    title: "Alignment over noise",
    description:
      "We build collaborative spaces for people who share the same values and long-term orientation.",
  },
  {
    title: "Access without unnecessary friction",
    description:
      "Validator participation is made more accessible by moving the validator layer to the smart-contract layer.",
  },
  {
    title: "Sustainable real-world impact",
    description:
      "Every incentive and ecosystem mechanism is directed toward real, sustainable collective impact.",
  },
]

const architectureDiff = [
  {
    label: "Conventional DPoS",
    points: [
      "Validator candidates usually need their own VPS/server.",
      "Technical barriers are higher for non-operator communities.",
      "Delegation is strong, but early access can be limited.",
    ],
  },
  {
    label: "Fenine FPoS",
    points: [
      "Candidates can stake without being required to run a VPS.",
      "The validator layer is managed through smart contracts.",
      "Community participation is broader through a finality-oriented design.",
    ],
  },
]

const milestones = [
  "Research on finality architecture and FPoS design.",
  "Implementation of the smart-contract validator layer.",
  "Onboarding early communities and infrastructure operators.",
  "Ecosystem expansion across tooling, wallets, and public applications.",
]

export default function AboutPage() {
  return (
    <main>
      <section
        id="roadmap"
        className="relative overflow-hidden border-b border-border/80"
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="mx-auto h-full w-full max-w-6xl px-4 sm:px-6">
            <div className="h-full max-w-4xl">
              <PhotonBeam
                transparentBg
                lineCount={72}
                signalCount={86}
                spreadHeight={42}
                speedGlobal={0.31}
                lineOpacity={0.38}
                trailLength={4}
                bloomStrength={2.6}
                bloomRadius={0.42}
                colorLine="#ca7e3a"
                colorSignal="#ca7e3a"
                useColor2
                colorSignal2="#ca7e3a"
                useColor3
                colorSignal3="#ca7e3a"
              />
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 md:py-20">
          <Badge variant="outline">About Fenine Network</Badge>
          <h1 className="mt-4 max-w-4xl text-3xl font-semibold tracking-wide md:text-5xl">
            BUILDING A BLOCKCHAIN NETWORK THAT IS FINALITY-FIRST AND
            COMMUNITY-FIRST
          </h1>
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Fenine Network exists to unite people around shared values and
            ideology. Through FPoS, network participation becomes more inclusive
            without losing structure, transparency, or long-term direction.
          </p>
        </div>
      </section>

      <Separator />

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold tracking-wide md:text-3xl">
            FENINE CORE VALUES
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Three principles that shape product direction, governance, and
            community growth.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {values.map((value) => (
            <Card key={value.title}>
              <CardHeader>
                <CardTitle>{value.title}</CardTitle>
                <CardDescription>{value.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-y border-border/80 bg-muted/20">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 md:py-20">
          <h2 className="text-2xl font-semibold tracking-wide md:text-3xl">
            FPOS VERSUS TRADITIONAL APPROACHES
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {architectureDiff.map((item) => (
              <Card key={item.label}>
                <CardHeader>
                  <Badge variant="outline" className="w-fit">
                    {item.label}
                  </Badge>
                </CardHeader>
                <CardContent className="space-y-2 text-xs text-muted-foreground">
                  {item.points.map((point) => (
                    <p key={point}>• {point}</p>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <div className="grid gap-8 md:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="text-2xl font-semibold tracking-wide md:text-3xl">
              THE TRAJECTORY WE ARE BUILDING
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Fenine&apos;s roadmap progresses in deliberate stages so network
              and ecosystem quality scale sustainably, not just quickly.
            </p>
          </div>
          <Card>
            <CardContent className="space-y-3 pt-4 text-xs text-muted-foreground">
              {milestones.map((item, index) => (
                <p key={item}>
                  {index + 1}. {item}
                </p>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          <ButtonLink href="/documentation" size="sm">
            Read Technical Docs
          </ButtonLink>
          <ButtonLink href="/governance" variant="outline" size="sm">
            Explore Governance
          </ButtonLink>
          <ButtonLink
            href="mailto:dev@fene.app?subject=Fenine%20Network%20Inquiry"
            variant="outline"
            size="sm"
          >
            Contact dev@fene.app
          </ButtonLink>
        </div>
      </section>
    </main>
  )
}
