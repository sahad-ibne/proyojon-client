"use client"

import React from "react"
import { motion } from "framer-motion"
import {
  ShieldCheck,
  TrendingDown,
  AlertTriangle,
  UserX,
  CheckCircle2,
  Scale,
} from "lucide-react"

type TrustRule = {
  code: string
  tag: string
  title: string
  description: string
  outcome: string
  iconBg: string
  tagClass: string
  iconName: "shield" | "ranking" | "warning" | "ban"
}

const TRUST_RULES: TrustRule[] = [
  {
    code: "RULE 01",
    tag: "Identity Verified",
    title: "NID Verification & Real Accountability",
    description:
      "Every worker submits valid NID documents before posting a service card. Verified identity records ensure real-world accountability if any serious dispute happens.",
    outcome: "Admin-verified NID on file",
    iconBg: "bg-emerald-500/15 text-emerald-500",
    tagClass:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    iconName: "shield",
  },
  {
    code: "RULE 02",
    tag: "Auto Ranking",
    title: "Negative Reviews Drop Post Visibility",
    description:
      "Poor work directly affects placement. Workers who receive bad reviews drop to the bottom of the list, while reliable pros with strong ratings get recommended first.",
    outcome: "Top-rated cards appear first",
    iconBg: "bg-sky-500/15 text-sky-500",
    tagClass: "border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400",
    iconName: "ranking",
  },
  {
    code: "RULE 03",
    tag: "2-Strike Warning",
    title: "Maximum 2 Warnings from Admin Panel",
    description:
      "If a worker acts unprofessionally or violates platform standards, the Admin Panel issues up to 2 official warnings so they have a clear chance to fix their conduct.",
    outcome: "Tracked in Admin Moderation Log",
    iconBg: "bg-amber-500/15 text-amber-500",
    tagClass:
      "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400",
    iconName: "warning",
  },
  {
    code: "RULE 04",
    tag: "Zero Tolerance",
    title: "Account Deletion & Strict Action",
    description:
      "If misconduct continues after 2 warnings, the worker's account is permanently deleted, all service posts are removed, and strict action is taken against them.",
    outcome: "Permanent ban on 3rd violation",
    iconBg: "bg-rose-500/15 text-rose-500",
    tagClass:
      "border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400",
    iconName: "ban",
  },
]

const iconMap = {
  shield: ShieldCheck,
  ranking: TrendingDown,
  warning: AlertTriangle,
  ban: UserX,
}

export default function TrustSafetyPillars() {
  return (
    <section
      id="trust-safety"
      className="w-full border-b bg-background py-16 md:py-24"
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Left Column: Contrasting Dark Summary & Strike Escalation Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="lg:sticky lg:top-24 lg:col-span-4"
          >
            <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 p-7 text-slate-50 shadow-xl sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                <Scale className="h-3.5 w-3.5" />
                <span>Fair & Strict Moderation</span>
              </div>

              <h2 className="mt-5 text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
                Built to Protect Every Home & Booking
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Great work gets rewarded with top visibility. Poor service or
                misconduct triggers automatic ranking drops, admin warnings, and
                permanent removal.
              </p>

              {/* Visual Escalation Ladder */}
              <div className="mt-7 space-y-2.5 rounded-2xl border border-slate-800/90 bg-slate-900/70 p-4">
                <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                  Admin Enforcement Ladder
                </p>

                <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-xs">
                  <span className="text-slate-300">Bad Review / Poor Work</span>
                  <span className="font-semibold text-sky-400">
                    Card Drops to Bottom
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-xs">
                  <span className="text-slate-300">Misconduct Reported</span>
                  <span className="font-semibold text-amber-400">
                    Up to 2 Admin Warnings
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs">
                  <span className="text-rose-200">3rd Violation</span>
                  <span className="font-semibold text-rose-400">
                    ID Deleted + Strict Action
                  </span>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs text-slate-400">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>Every worker starts with verified NID credentials</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Clean Horizontal Rules (No Repeating Grid Cards) */}
          <div className="divide-y divide-border border-y lg:col-span-8">
            {TRUST_RULES.map((rule, index) => {
              const Icon = iconMap[rule.iconName]

              return (
                <motion.div
                  key={rule.code}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                  className="group flex flex-col gap-4 py-6 transition-colors hover:bg-muted/30 sm:flex-row sm:items-start sm:gap-5 sm:px-4"
                >
                  {/* Icon */}
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${rule.iconBg}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  {/* Rule Content */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-xs font-bold tracking-wider text-muted-foreground">
                        {rule.code}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${rule.tagClass}`}
                      >
                        {rule.tag}
                      </span>
                    </div>

                    <h3 className="mt-2 text-lg font-semibold tracking-tight sm:text-xl">
                      {rule.title}
                    </h3>

                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {rule.description}
                    </p>

                    <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-foreground/80">
                      <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                      <span>{rule.outcome}</span>
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
