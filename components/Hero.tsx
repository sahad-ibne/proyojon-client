"use client"

import React, { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  PhoneCall,
  CheckCircle2,
  Search,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

const samplePrompts = [
  "fan making noise",
  "class 9 math tutor",
  "kitchen pipe leak",
]

const steps = [
  {
    id: "01",
    tab: "Verified Pros",
    badge: "NID Verified",
    title: "Single-Category Verified Workers",
    desc: "Every worker is NID-checked by admin and earns a verified badge in their dedicated service category.",
    gradient: "from-violet-600 via-indigo-600 to-purple-700",
    icon: ShieldCheck,
  },
  {
    id: "02",
    tab: "Instant Connect",
    badge: "Message & Call",
    title: "Short Message or Direct Call",
    desc: "Send a quick problem note or call the worker directly from their verified profile to confirm availability.",
    gradient: "from-sky-600 via-blue-600 to-indigo-700",
    icon: PhoneCall,
  },
  {
    id: "03",
    tab: "Safe Completion",
    badge: "Tracked & Reviewed",
    title: "Job Acceptance, Payment & Review",
    desc: "Workers accept requests, complete work smoothly, and customers settle payment with transparent reviews.",
    gradient: "from-emerald-600 via-teal-600 to-cyan-700",
    icon: CheckCircle2,
  },
]

export default function Hero() {
  const [query, setQuery] = useState("")
  const [activeIndex, setActiveIndex] = useState(0)

  const currentStep = steps[activeIndex]
  const ActiveIcon = currentStep.icon

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = query.trim()
    window.location.href = trimmed
      ? `/diagnose?q=${encodeURIComponent(trimmed)}`
      : "/diagnose"
  }

  return (
    <section className="relative overflow-hidden border-b bg-background py-16 md:py-24">
      {/* Clean Subtle Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.35)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.35)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000_55%,transparent_100%)] bg-[size:48px_48px]"
      />

      {/* Soft Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="relative container mx-auto grid grid-cols-1 items-center gap-12 px-4 lg:grid-cols-12 lg:gap-10">
        {/* Left: Focused Headline, Search/AI Bar & CTAs */}
        <div className="space-y-6 lg:col-span-7">
          <Badge
            variant="secondary"
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            Chattogram Local Service Marketplace
          </Badge>

          <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.4rem] lg:leading-[1.12]">
            Reliable local help,{" "}
            <span className="bg-gradient-to-r from-primary via-violet-500 to-sky-500 bg-clip-text text-transparent">
              made simple & trusted.
            </span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Find NID-verified electricians, plumbers, AC technicians, and home
            tutors nearby.
            <br />
            Describe your issue or browse verified service cards and connect
            directly.
          </p>

          {/* Clean Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="flex max-w-xl flex-col gap-2 rounded-2xl border bg-card p-2 shadow-sm sm:flex-row sm:items-center"
          >
            <div className="flex flex-1 items-center gap-2.5 px-2.5">
              <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
              <Input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Describe an issue..."
                className="h-10 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
              />
            </div>
            <Button
              type="submit"
              className="h-10 shrink-0 px-5 whitespace-nowrap"
            >
              AI Diagnose
            </Button>
          </form>

          {/* Subtle Quick Examples */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span>Popular:</span>
            {samplePrompts.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => setQuery(sample)}
                className="rounded-md border bg-muted/40 px-2.5 py-1 transition hover:border-primary/40 hover:bg-muted hover:text-foreground"
              >
                {sample}
              </button>
            ))}
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button size="lg" asChild className="h-11 px-6">
              <Link
                href="/services"
                className="inline-flex items-center whitespace-nowrap"
              >
                <span>Explore Services</span>
                <ArrowRight className="ml-2 h-4 w-4 shrink-0" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="h-11 px-6">
              <Link
                href="/sign-up?role=worker"
                className="inline-flex items-center whitespace-nowrap"
              >
                Offer a Service
              </Link>
            </Button>
          </div>
        </div>

        {/* Right: Single Dynamic Card + Clean Step Switcher */}
        <div className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <div className="relative">
            {/* Subtle Back Card Depth */}
            <div
              aria-hidden="true"
              className="absolute inset-x-4 -bottom-3 h-full rounded-3xl border bg-muted/60"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className={`relative rounded-3xl bg-gradient-to-br ${currentStep.gradient} p-7 text-white shadow-xl`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-widest text-white/75 uppercase">
                    Step {currentStep.id}
                  </span>
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-sm">
                    {currentStep.badge}
                  </span>
                </div>

                <div className="mt-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                  <ActiveIcon className="h-6 w-6" />
                </div>

                <h2 className="mt-5 text-2xl leading-snug font-bold">
                  {currentStep.title}
                </h2>

                <p className="mt-2.5 text-sm leading-relaxed text-white/85">
                  {currentStep.desc}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Interactive Step Selector Pills */}
          <div className="mt-6 grid grid-cols-3 gap-2">
            {steps.map((step, index) => {
              const active = index === activeIndex
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`rounded-xl border px-3 py-2 text-left text-xs transition ${
                    active
                      ? "border-primary bg-primary/10 font-semibold text-foreground"
                      : "bg-card/70 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="block text-[10px] opacity-70">
                    0{index + 1}
                  </span>
                  <span className="line-clamp-1">{step.tab}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
