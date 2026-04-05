import type { SVGProps } from "react"
import {
  Activity,
  Blocks,
  BookOpen,
  Coins,
  Database,
  Globe,
  Link2,
  Network,
  Server,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react"

function DotIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="7" fill="currentColor" />
    </svg>
  )
}

export const Icons = {
  gitHub: DotIcon,
  react: DotIcon,
  tailwind: DotIcon,
  logo: DotIcon,
  apple: DotIcon,
  openai: DotIcon,
  validator: ShieldCheck,
  infra: Server,
  sdk: Blocks,
  wallet: Wallet,
  liquidity: Coins,
  bridge: Link2,
  analytics: Activity,
  data: Database,
  community: Users,
  global: Globe,
  governance: BookOpen,
  network: Network,
}
