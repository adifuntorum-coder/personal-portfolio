import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
} from "lucide-react";

export default function Home() {
  return (
    <div className="space-y-24 pb-12 sm:space-y-32">
      <section className="grid min-h-[min(680px,calc(100svh-9rem))] items-center gap-14 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        <div className="relative z-10">
          <p className="mb-7 text-xs font-semibold uppercase tracking-[0.28em] text-yellow-300">
            Personal portfolio
          </p>
          <h1 className="max-w-3xl text-balance font-heading text-5xl font-semibold leading-[1.06] tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl">
            Hello, I’m <span className="text-yellow-300">Arvi.</span>
            <br />
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-zinc-400 sm:text-lg">
            A personal space for the things I’m learning, the experiences that
            shape me, and the interests that keep me curious.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/about"
              className="inline-flex min-h-12 items-center gap-3 rounded-full bg-yellow-300 px-6 text-sm font-semibold text-zinc-950 transition hover:bg-yellow-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-200"
            >
              Get to know me <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/15 px-6 text-sm font-medium text-zinc-200 transition hover:border-yellow-300/60 hover:text-yellow-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-200"
            >
              Say hello <ArrowDownRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="relative mx-auto aspect-[3/4] w-full max-w-[360px] overflow-hidden rounded-[2rem] border border-yellow-300/20">
          <Image
            src="/arvi-portrait.png"
            alt="Arvi"
            fill
            priority
            sizes="(max-width: 768px) 80vw, 360px"
            className="object-cover"
          />
        </div>
      </section>
    </div>
  );
}
