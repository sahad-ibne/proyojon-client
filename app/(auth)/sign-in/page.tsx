import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BadgeCheck, MapPin, Wrench } from "lucide-react"

import SignInForm from "./sign-in-form"

export const metadata: Metadata = {
  title: "Sign in | Proyojon",
  description: "Sign in to find and manage trusted local services with Proyojon.",
}

const serviceImages = [
  {
    src: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=85",
    alt: "Electrician working on a home repair",
    className: "col-start-1 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85",
    alt: "Tutor helping a student learn",
    className: "col-start-3 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=900&q=85",
    alt: "Plumbing tools ready for a repair",
    className: "col-start-1 row-span-2 row-start-3",
  },
  {
    src: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=85",
    alt: "Craftsperson working with wood",
    className: "col-start-3 row-span-2 row-start-3",
  },
]

function ServiceImage({
  src,
  alt,
  className,
}: (typeof serviceImages)[number]) {
  return (
    <div
      className={`relative min-h-0 overflow-hidden rounded-2xl ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        loading="eager"
        sizes="(min-width: 1024px) 18vw, 45vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-slate-950/20" />
    </div>
  )
}

export default function SignInPage() {
  return (
    <main className="relative isolate flex min-h-svh items-center justify-center overflow-hidden bg-[#e8f7f0] px-4 py-8 text-slate-950 sm:px-8 lg:px-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full bg-emerald-300/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-[-8rem] h-[28rem] w-[28rem] rounded-full bg-teal-300/40 blur-3xl"
      />

      <section className="relative grid w-full max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-[0_32px_100px_-44px_rgba(15,86,66,0.42)] lg:min-h-[640px] lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative m-3 min-h-[300px] overflow-hidden rounded-[1.5rem] bg-slate-900 p-2 sm:m-4 sm:min-h-[360px] lg:min-h-0">
          <div className="grid h-full min-h-[284px] grid-cols-3 grid-rows-4 gap-2 sm:min-h-[344px] lg:min-h-[600px]">
            {serviceImages.map((image) => (
              <ServiceImage key={image.alt} {...image} />
            ))}

            <div className="col-start-2 row-span-2 row-start-1 flex flex-col justify-between rounded-2xl bg-[#f06a4e] p-4 text-white sm:p-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                <Wrench className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xl font-semibold leading-tight sm:text-2xl">
                  Local help,
                  <br />
                  made simple.
                </p>
                <p className="mt-2 text-xs leading-relaxed text-white/85 sm:text-sm">
                  Find the right professional for the jobs that matter at home.
                </p>
              </div>
            </div>

            <div className="col-start-2 row-start-3 row-span-2 flex flex-col justify-between rounded-2xl bg-emerald-500 p-4 text-white sm:p-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-lg font-semibold leading-tight sm:text-xl">
                  Trusted services,
                  <br />
                  closer to home.
                </p>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-white/90 sm:text-sm">
                  <BadgeCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  NID-verified professionals
                </p>
              </div>
            </div>
          </div>

          <div className="absolute right-4 bottom-4 left-4 hidden items-center justify-between rounded-2xl border border-white/20 bg-slate-950/45 p-4 text-white backdrop-blur-md sm:flex lg:right-6 lg:bottom-6 lg:left-6">
            <div>
              <p className="text-sm font-semibold">One place for local help</p>
              <p className="mt-1 text-xs text-white/75">
                Home repairs, tutoring, and more.
              </p>
            </div>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </div>
        </div>

        <div className="flex flex-col px-6 pt-3 pb-8 sm:px-10 sm:pt-5 sm:pb-10 lg:px-12 lg:py-10">
          <header className="flex items-center justify-between gap-3">
            <Link
              href="/"
              className="flex items-center gap-2 font-semibold tracking-tight"
              aria-label="Proyojon home"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <Wrench className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-lg">Proyojon</span>
            </Link>
            <p className="text-right text-xs text-slate-500 sm:text-sm">
              New to Proyojon?{" "}
              <Link
                href="/sign-up"
                className="font-semibold text-emerald-700 hover:text-emerald-800"
              >
                Sign up
              </Link>
            </p>
          </header>

          <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-9 sm:py-12 lg:py-6">
            <div className="mb-7 text-center">
              <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-emerald-700 uppercase">
                Welcome back
              </p>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-[2rem]">
                Sign in to <span className="text-emerald-700">Proyojon</span>
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-slate-500">
                Find trusted local services and manage your requests, all in
                one place.
              </p>
            </div>

            <SignInForm />
          </div>

          <p className="text-center text-xs text-slate-400">
            Find and manage trusted local services with Proyojon.
          </p>
        </div>
      </section>
    </main>
  )
}
