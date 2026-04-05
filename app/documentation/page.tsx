import type { Metadata } from "next"

import { ButtonLink } from "@/components/site/button-link"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { HyperText } from "@/components/ui/hyper-text"
import { Separator } from "@/components/ui/separator"

export const metadata: Metadata = {
  title: "Documentation | Fenine Network",
  description:
    "Fenine Network documentation hub for quickstart, FPoS architecture, and ecosystem integrations.",
}

const quickstart = [
  {
    title: "Understand the FPoS model",
    description:
      "Start with finality concepts, validator-candidate roles, and how they connect to the smart-contract layer.",
  },
  {
    title: "Set up wallet and staking flow",
    description:
      "Follow network access guidance, wallet configuration, and your first staking simulation.",
  },
  {
    title: "Choose a contribution path",
    description:
      "Pick a technical or community path: infrastructure, tooling, education, or ecosystem partnerships.",
  },
]

const docMap = [
  {
    title: "Protocol Overview",
    description:
      "Fenine network architecture, core modules, and the finality lifecycle.",
  },
  {
    title: "Validator Candidate Guide",
    description:
      "Staking guidance, governance process, and participation best practices.",
  },
  {
    title: "Operator & Infra Handbook",
    description:
      "Documentation for node operators, monitoring setup, and reliability standards.",
  },
  {
    title: "SDK & Integration",
    description:
      "Integration references for wallets, explorers, analytics, and ecosystem applications.",
  },
]

const technicalFaq = [
  {
    id: "t-1",
    q: "Is FPoS suitable for large-scale community applications?",
    a: "Yes. FPoS is designed to preserve finality while lowering participation barriers, so large communities can contribute without excessive infrastructure overhead.",
  },
  {
    id: "t-2",
    q: "How can a validator model without mandatory VPS stay secure?",
    a: "Security is maintained through smart-contract rules, staking mechanisms, and network infrastructure operations still handled by node operators.",
  },
  {
    id: "t-3",
    q: "Is there documentation for product integration teams?",
    a: "Yes. Fenine docs include protocol overviews, integration guides, and workflow references for both product and community teams.",
  },
]

export default function DocumentationPage() {
  return (
    <main>
      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <Badge variant="outline">Documentation Hub</Badge>
        <HyperText
          as="h1"
          startOnView
          preserveCase
          duration={900}
          className="mt-4 max-w-4xl py-0 text-3xl font-semibold tracking-wide text-foreground md:text-5xl"
        >
          EVERYTHING YOU NEED TO START BUILDING ON FENINE
        </HyperText>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          This page is the entry point to Fenine Network documentation. Fenine
          is a next-generation Finality Proof-of-Stake (FPoS) blockchain staking
          platform similar to BNB Chain, Cosmos, and other leading networks.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <ButtonLink href="#quickstart" size="sm">
            Quickstart
          </ButtonLink>
          <ButtonLink href="#protocol" variant="outline" size="sm">
            Protocol Guide
          </ButtonLink>
        </div>
      </section>

      <Separator />

      <section
        id="quickstart"
        className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 md:py-20"
      >
        <HyperText
          as="h2"
          startOnView
          preserveCase
          duration={850}
          className="py-0 text-2xl font-semibold tracking-wide text-foreground md:text-3xl"
        >
          QUICKSTART IN 3 STEPS
        </HyperText>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {quickstart.map((item, index) => (
            <Card key={item.title}>
              <CardHeader>
                <Badge variant="secondary" className="w-fit">
                  Step {index + 1}
                </Badge>
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section id="protocol" className="border-y border-border/80 bg-muted/20">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 md:py-20">
          <HyperText
            as="h2"
            startOnView
            preserveCase
            duration={850}
            className="py-0 text-2xl font-semibold tracking-wide text-foreground md:text-3xl"
          >
            CORE DOCUMENTATION MAP
          </HyperText>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {docMap.map((item) => (
              <Card key={item.title}>
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-[1fr_1fr] md:py-20">
        <div className="space-y-3">
          <Badge variant="outline">Technical FAQ</Badge>
          <HyperText
            as="h2"
            startOnView
            preserveCase
            duration={900}
            className="py-0 text-2xl font-semibold tracking-wide text-foreground md:text-3xl"
          >
            COMMON TECHNICAL QUESTIONS
          </HyperText>
          <p className="text-sm text-muted-foreground">
            If you need deeper implementation detail, use this page as your
            orientation before diving into full technical docs.
          </p>
        </div>
        <Accordion>
          {technicalFaq.map((item) => (
            <AccordionItem key={item.id}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="border-t border-border/80 bg-muted/20">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-8 sm:px-6">
          <p className="text-xs text-muted-foreground">
            Need deeper docs? Connect your docs domain (for example,
            docs.fenine.network) to this content structure.
          </p>
          <ButtonLink href="/governance" size="sm">
            View Governance Architecture
          </ButtonLink>
        </div>
      </section>
    </main>
  )
}
