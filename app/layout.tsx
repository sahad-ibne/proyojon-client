import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import CategoriesGrid from "@/components/CategoriesGrid"
import HowItWorks from "../components/HowItWorks"
import TrustSafetyPillars from "@/components/TrustSafetyPillars"
import StatsTestimonials from "@/components/StatsTestimonials"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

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
        fontMono.variable,
        "font-sans",
        geist.variable
      )}
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <Hero />
          <CategoriesGrid />
          <HowItWorks />
          <TrustSafetyPillars />
          <StatsTestimonials />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
