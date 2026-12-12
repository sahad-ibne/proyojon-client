"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import {
  Zap,
  GraduationCap,
  Droplets,
  Wind,
  Refrigerator,
  Wifi,
  Hammer,
  Paintbrush,
  ArrowUpRight,
} from "lucide-react"

import { SERVICE_CATEGORIES, type ServiceCategoryItem } from "@/lib/categories"

const iconMap = {
  zap: Zap,
  graduation: GraduationCap,
  droplets: Droplets,
  wind: Wind,
  fridge: Refrigerator,
  wifi: Wifi,
  hammer: Hammer,
  paintbrush: Paintbrush,
}

export default function CategoriesGrid() {
  return (
    <section
      id="categories"
      className="border-b border-slate-900 bg-[#080f24] py-16 text-white md:py-24"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="text-3xl font-black tracking-tight sm:text-5xl">
            CATEGORIES
          </h2>

          <Link
            href="/services"
            className="hidden items-center gap-1 text-sm font-medium text-slate-300 transition hover:text-white sm:inline-flex"
          >
            <span>View all services</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-12 md:auto-rows-[210px]">
          {SERVICE_CATEGORIES.map(
            (category: ServiceCategoryItem, idx: number) => {
              const Icon = iconMap[category.iconName]
              const layoutClass =
                {
                  electrician: "md:col-span-4 md:row-span-2",
                  "home-tutor": "md:col-span-4",
                  plumber: "md:col-span-4",
                  "ac-repair": "md:col-span-4",
                  "appliance-repair": "md:col-span-4",
                  "wifi-it-support": "md:col-span-4",
                  carpenter: "md:col-span-4",
                  painter: "md:col-span-4",
                }[category.slug] ?? "md:col-span-4"
              const isTallFeature = category.slug === "electrician"

              return (
                <motion.div
                  key={category.slug}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className={layoutClass}
                >
                  <Link
                    href={`/services?category=${category.slug}`}
                    className="group relative isolate flex h-[210px] overflow-hidden rounded-2xl bg-slate-950 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl md:h-full"
                  >
                    <Image
                      src={category.image}
                      alt={`${category.name} service`}
                      fill
                      sizes={
                        isTallFeature
                          ? "(min-width: 768px) 33vw, 100vw"
                          : "(min-width: 768px) 33vw, 100vw"
                      }
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-slate-950/5" />

                    <div className="relative z-10 flex w-full flex-col p-5 text-white">
                      <div className="flex items-start justify-between">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-slate-950/55 backdrop-blur-sm ${category.accentBg}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-slate-950/45 text-white backdrop-blur-sm transition-all group-hover:bg-white group-hover:text-slate-950">
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>

                      <div className="mt-auto">
                        <h3
                          className={
                            isTallFeature
                              ? "text-2xl font-bold"
                              : "text-xl font-bold"
                          }
                        >
                          {category.name}
                        </h3>
                        <p
                          className={`mt-2 leading-relaxed text-slate-200 ${
                            isTallFeature ? "text-sm" : "text-xs"
                          }`}
                        >
                          {category.featuredDesc}
                        </p>
                        {isTallFeature && (
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {category.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md border border-white/20 bg-slate-950/45 px-2 py-1 text-[11px] text-white backdrop-blur-sm"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )
            }
          )}
        </div>
      </div>
    </section>
  )
}
