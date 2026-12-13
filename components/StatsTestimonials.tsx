"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Star,
  Quote,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  MapPin,
  Phone,
  UserRound,
  Wrench,
  BriefcaseBusiness,
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

type MetricItem = {
  stat: string
  title: string
  note: string
}

type StoryItem = {
  name: string
  location: string
  category: string
  quote: string
  workerName: string
  customerPhone: string
  workerPhone: string
  completedAt: string
  job: string
}

const KEY_METRICS: MetricItem[] = [
  {
    stat: "8 Roles",
    title: "Single-Category Focus",
    note: "Each worker sticks to one specialty",
  },
  {
    stat: "Direct",
    title: "Call & Short Note",
    note: "Talk directly from any service card",
  },
  {
    stat: "Fair Rank",
    title: "Rating-Driven Order",
    note: "Trusted pros stay visible up top",
  },
  {
    stat: "Banglish",
    title: "Easy Problem Input",
    note: "Describe issues naturally in your words",
  },
]

const FEATURED_STORY: StoryItem = {
  name: "Tanvir Ahmed",
  location: "Nasirabad, Chattogram",
  category: "Electrician",
  quote:
    "Our main switchboard started tripping right before evening. Finding a dedicated electrician card, sending a quick note, and calling directly saved us from hunting around neighborhoods in the dark.",
  workerName: "Rakib Hasan",
  customerPhone: "+880 1712-345678",
  workerPhone: "+880 1811-234567",
  completedAt: "12 December 2026",
  job: "Main switchboard repair",
}

const SIDE_STORIES: StoryItem[] = [
  {
    name: "Nusrat Jahan",
    location: "Halishahar, Chattogram",
    category: "Home Tutor",
    quote:
      "Having clear subject tags and real feedback made picking a math tutor straightforward and stress-free.",
    workerName: "Farhana Akter",
    customerPhone: "+880 1718-112233",
    workerPhone: "+880 1911-998877",
    completedAt: "9 December 2026",
    job: "HSC math preparation",
  },
  {
    name: "Mahmudul Hasan",
    location: "Agrabad, Chattogram",
    category: "AC Repair",
    quote:
      "Explaining the cooling drop in Banglish pointed straight to the right technician without back-and-forth guesswork.",
    workerName: "Jahidul Islam",
    customerPhone: "+880 1622-556677",
    workerPhone: "+880 1813-445566",
    completedAt: "6 December 2026",
    job: "AC cooling diagnosis",
  },
]

export default function StatsTestimonials() {
  const [selectedStory, setSelectedStory] = useState<StoryItem | null>(null)

  return (
    <section
      id="reviews"
      className="w-full scroll-mt-20 border-b border-slate-200 bg-slate-50 py-16 text-slate-950 md:py-24 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
    >
      <div className="container mx-auto px-4">
        <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-blue-600 uppercase">
              Real Local Experiences
            </p>
            <h2 className="text-3xl font-black tracking-tight sm:text-5xl">
              Built for everyday problems
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base dark:text-slate-400">
              From finding the right worker to completing the job, Proyojon
              keeps every step clear and direct.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <BadgeCheck className="h-4 w-4 text-emerald-500" />
            Community trust signals
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4"
        >
          {KEY_METRICS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="group rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
            >
              <p className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                {item.stat}
              </p>
              <p className="mt-2 text-sm font-bold text-slate-800 dark:text-slate-200">
                {item.title}
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                {item.note}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35 }}
            onClick={() => setSelectedStory(FEATURED_STORY)}
            aria-label={`View completed ${FEATURED_STORY.category} job by ${FEATURED_STORY.workerName}`}
            className="group relative flex min-h-[360px] cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 text-left transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl sm:p-9 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-300">
                  {FEATURED_STORY.category}
                </span>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
              </div>

              <Quote className="mt-8 h-8 w-8 text-blue-600/30" />

              <blockquote className="mt-4 max-w-2xl text-xl leading-relaxed font-bold tracking-tight text-slate-950 sm:text-2xl dark:text-white">
                &ldquo;{FEATURED_STORY.quote}&rdquo;
              </blockquote>
            </div>

            <div className="mt-8 flex items-end justify-between border-t border-slate-100 pt-5 dark:border-slate-800">
              <div>
                <p className="text-sm font-bold">{FEATURED_STORY.name}</p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {FEATURED_STORY.location}
                </p>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 transition-colors group-hover:border-slate-950 group-hover:bg-slate-950 group-hover:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:group-hover:border-white dark:group-hover:bg-white dark:group-hover:text-slate-950">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </motion.button>

          <div className="grid gap-6 lg:col-span-5">
            {SIDE_STORIES.map((story, index) => (
              <motion.button
                type="button"
                key={story.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: (index + 1) * 0.08 }}
                onClick={() => setSelectedStory(story)}
                aria-label={`View completed ${story.category} job by ${story.workerName}`}
                className="group flex min-h-[168px] cursor-pointer flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 text-left transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold tracking-[0.12em] text-blue-600 uppercase">
                      {story.category}
                    </span>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
                  <div>
                    <p className="text-sm font-bold">{story.name}</p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {story.location}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-950 dark:group-hover:text-white" />
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        <Dialog
          open={selectedStory !== null}
          onOpenChange={(open) => {
            if (!open) setSelectedStory(null)
          }}
        >
          {selectedStory && (
            <DialogContent
              showCloseButton
              className="max-h-[calc(100vh-2rem)] max-w-[calc(100%-2rem)] overflow-y-auto rounded-3xl bg-white p-0 text-slate-950 sm:max-w-2xl dark:bg-slate-900 dark:text-white"
            >
              <div className="border-b border-slate-100 px-6 py-5 pr-14 sm:px-8 dark:border-slate-800">
                <DialogHeader>
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-300">
                      {selectedStory.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      Job completed
                    </span>
                  </div>
                  <DialogTitle className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                    {selectedStory.job}
                  </DialogTitle>
                  <DialogDescription className="leading-6 text-slate-500 dark:text-slate-400">
                    Verified booking details and customer feedback
                  </DialogDescription>
                </DialogHeader>
              </div>

              <div className="grid gap-6 px-6 py-6 sm:px-8 md:grid-cols-[1.15fr_0.85fr]">
                <div>
                  <div className="relative rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/50">
                    <Quote className="mb-3 h-6 w-6 text-blue-600/30" />
                    <blockquote className="text-base leading-7 font-semibold text-slate-800 dark:text-slate-200">
                      &ldquo;{selectedStory.quote}&rdquo;
                    </blockquote>
                    <div className="mt-5 flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid content-start gap-3">
                  <div className="flex items-start gap-3 rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                    <UserRound className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                    <div>
                      <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                        Customer
                      </p>
                      <p className="mt-1 text-sm font-bold">
                        {selectedStory.name}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                    <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-violet-600" />
                    <div>
                      <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                        Worker
                      </p>
                      <p className="mt-1 text-sm font-bold">
                        {selectedStory.workerName}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                    <div>
                      <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                        Location
                      </p>
                      <p className="mt-1 text-sm font-bold">
                        {selectedStory.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                    <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <div>
                      <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                        Completed
                      </p>
                      <p className="mt-1 text-sm font-bold">
                        {selectedStory.completedAt}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid border-t border-slate-100 sm:grid-cols-2 dark:border-slate-800">
                <a
                  href={`tel:${selectedStory.customerPhone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 px-6 py-4 transition-colors hover:bg-slate-50 sm:px-8 dark:hover:bg-slate-800"
                >
                  <Phone className="h-4 w-4 text-blue-600" />
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                      Customer phone
                    </p>
                    <p className="mt-1 text-sm font-bold">
                      {selectedStory.customerPhone}
                    </p>
                  </div>
                </a>
                <a
                  href={`tel:${selectedStory.workerPhone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 border-t border-slate-100 px-6 py-4 transition-colors hover:bg-slate-50 sm:border-t-0 sm:border-l sm:px-8 dark:border-slate-800 dark:hover:bg-slate-800"
                >
                  <BriefcaseBusiness className="h-4 w-4 text-violet-600" />
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                      Worker phone
                    </p>
                    <p className="mt-1 text-sm font-bold">
                      {selectedStory.workerPhone}
                    </p>
                  </div>
                </a>
              </div>
            </DialogContent>
          )}
        </Dialog>
      </div>
    </section>
  )
}
