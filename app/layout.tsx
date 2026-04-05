import { Geist, Geist_Mono } from "next/font/google"
import type { Metadata } from "next"
import { Agentation } from "agentation"

import "./globals.css"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { ThemeProvider } from "@/components/theme-provider"
import { TooltipProvider } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Fenine Network",
  description:
    "Fenine Network introduces FPoS (Finality Proof of Stake) for a more inclusive, community-first blockchain consensus.",
}

const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
})

const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontSans.variable,
        "font-mono",
        geistMono.variable
      )}
    >
      <body suppressHydrationWarning>
        <ThemeProvider>
          <TooltipProvider>
            <div className="min-h-dvh bg-background">
              <Header />
              {children}
              <Footer />
            </div>
            {process.env.NODE_ENV === "development" && <Agentation />}
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
