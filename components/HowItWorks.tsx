"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  ShieldCheck,
  Sparkles,
  PhoneCall,
  CheckCircle2,
  ArrowRight,
} from "lucide-react"

type HowItWorksStep = {
  number: string
  title: string
  subtitle: string
  description: string
  accentClass: string
  iconClass: string
  iconName: "shield" | "sparkles" | "phone" | "check"
}

const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: "01",
    title: "NID Verify & Post",
    subtitle: "Worker Onboarding",
    description:
      "Single-category workers upload their NID, get verified by admin, and publish clear service cards.",
    accentClass:
      "bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300",
    iconClass: "group-hover:bg-violet-600 group-hover:text-white",
    iconName: "shield",
  },
  {
    number: "02",
    title: "Describe & Match",
    subtitle: "Banglish AI Diagnosis",
    description:
      "Write your issue in Bangla or Banglish to spot the right category and find matching local cards.",
    accentClass: "bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-300",
    iconClass: "group-hover:bg-sky-600 group-hover:text-white",
    iconName: "sparkles",
  },
  {
    number: "03",
    title: "Message or Call",
    subtitle: "Direct Connection",
    description:
      "Send a short problem note or call the worker directly to confirm details and arrival time.",
    accentClass:
      "bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300",
    iconClass: "group-hover:bg-amber-500 group-hover:text-white",
    iconName: "phone",
  },
  {
    number: "04",
    title: "Accept & Complete",
    subtitle: "Track, Pay & Review",
    description:
      "Workers accept the job request, complete the service smoothly, and wrap up with payment and feedback.",
    accentClass:
      "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300",
    iconClass: "group-hover:bg-emerald-600 group-hover:text-white",
    iconName: "check",
  },
]

const iconMap = {
  shield: ShieldCheck,
  sparkles: Sparkles,
  phone: PhoneCall,
  check: CheckCircle2,
}

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section
      id="how-it-works"
      className="w-full border-b border-slate-200 bg-slate-50 py-16 text-slate-950 md:py-24 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
    >
      <div className="container mx-auto px-4">
        <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-blue-600 uppercase">
              Simple 4-Step Flow
            </p>
            <h2 className="text-3xl font-black tracking-tight sm:text-5xl">
              How Proyojon Works
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base dark:text-slate-400">
              From verified worker posts to direct calls, job acceptance, and
              completion—every step follows a clear and fast path.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            {HOW_IT_WORKS_STEPS.map((step, index) => {
              const isSelected = activeStep === index
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  className={`relative overflow-hidden rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                    isSelected
                      ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                      : "text-slate-500 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                  }`}
                >
                  <span className="relative z-10">Step {step.number}</span>
                  {isSelected && (
                    <motion.span
                      layoutId="active-step"
                      className="absolute inset-0 rounded-lg bg-slate-950 dark:bg-white"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS_STEPS.map((step, index) => {
            const Icon = iconMap[step.iconName]
            const isSelected = activeStep === index

            return (
              <motion.button
                key={step.number}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.42, delay: index * 0.08 }}
                onMouseEnter={() => setActiveStep(index)}
                onFocus={() => setActiveStep(index)}
                onClick={() => setActiveStep(index)}
                className={`group relative flex min-h-[260px] cursor-pointer flex-col overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 sm:min-h-[280px] sm:p-6 ${
                  isSelected
                    ? "-translate-y-1 border-slate-950 bg-white shadow-[0_18px_50px_-20px_rgba(15,23,42,0.28)] dark:border-slate-300 dark:bg-slate-900 dark:shadow-[0_18px_50px_-20px_rgba(0,0,0,0.8)]"
                    : "border-slate-200 bg-white/80 hover:-translate-y-1 hover:border-slate-300 hover:bg-white hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-slate-700 dark:hover:bg-slate-900"
                }`}
              >
                <div className="relative z-10 flex items-start justify-between">
                  <motion.div
                    animate={
                      isSelected ? { scale: [1, 1.05, 1] } : { scale: 1 }
                    }
                    transition={{ duration: 0.45 }}
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-colors duration-300 ${step.accentClass} ${step.iconClass}`}
                  >
                    <Icon className="h-6 w-6" />
                  </motion.div>
                  <span className="text-4xl font-black tracking-tighter text-slate-300 transition-colors group-hover:text-slate-400 dark:text-slate-600 dark:group-hover:text-slate-500">
                    {step.number}
                  </span>
                </div>

                <div className="mt-10">
                  <p className="text-[11px] font-bold tracking-[0.16em] text-blue-600 uppercase">
                    {step.subtitle}
                  </p>
                  <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                    {step.description}
                  </p>
                </div>

                <div className="mt-auto pt-6">
                  <div className="flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                    <span className="text-xs font-bold text-slate-400 dark:text-slate-500">
                      {isSelected ? "Current step" : "Explore step"}
                    </span>
                    <motion.span
                      animate={isSelected ? { x: [0, 4, 0] } : { x: 0 }}
                      transition={{
                        duration: 1.2,
                        repeat: isSelected ? Infinity : 0,
                      }}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-colors group-hover:bg-slate-950 group-hover:text-white dark:bg-slate-800 dark:text-slate-200 dark:group-hover:bg-white dark:group-hover:text-slate-950"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </motion.span>
                  </div>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
