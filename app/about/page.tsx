import Link from "next/link";
import { ArrowUpRight, Compass, Sparkles } from "lucide-react";

export default function About() {
  return (
    <article className="mx-auto max-w-4xl space-y-12 pb-12">
      <header className="max-w-3xl">
        <h1 className="font-heading text-4xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-6xl">
          A little about <span className="text-yellow-300">me.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
          I'm Arvi, a second-year Computer Science student at Naga College Foundation, Inc.

I'm excited to learn new things and explore different programming languages that can help me build a successful career in the future.

I'm currently interested in becoming a frontend developer, but I'm also open to learning backend development to improve my skills and knowledge.
        </p>
      </header>

      <section className="grid gap-5 md:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-3xl border border-white/10 bg-[#111113] p-7 sm:p-9">
          <div className="mb-7 flex size-11 items-center justify-center rounded-2xl bg-yellow-300/10 text-yellow-300">
            <Compass className="size-5" aria-hidden="true" />
          </div>
          <h2 className="font-heading text-2xl font-semibold text-white">Where I’m headed</h2>
          <p className="mt-4 leading-7 text-zinc-400">
            I am still not good at programming but I am learning and improving my skills every day. My goal is to become a proficient web developer, capable of building innovative and efficient web applications. I am particularly interested in front-end development, where I can combine my creativity with technical skills to create visually appealing and functional user interfaces.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-yellow-300/20 bg-yellow-300 p-7 text-zinc-950 sm:p-9">
          <Sparkles className="mb-8 size-6" aria-hidden="true" />
          <p className="text-xs font-bold uppercase tracking-[0.23em] text-zinc-800/70">A personal note</p>
          <p className="mt-4 font-heading text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
            The future depends on what you do today. 
            </p>
        </div>
      </section>

      <section className="flex flex-col justify-between gap-5 rounded-3xl border border-white/10 bg-white/[0.025] p-7 sm:flex-row sm:items-center sm:p-9">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-yellow-300">Keep exploring</p>
          <h2 className="mt-3 font-heading text-2xl font-semibold text-white">There’s more to the story.</h2>
          <p className="mt-2 text-sm leading-6 text-zinc-400">Take a look at my education and the things I enjoy.</p>
        </div>
        <Link href="/education" className="inline-flex items-center gap-2 text-sm font-semibold text-yellow-300 transition hover:text-yellow-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-200">
          View education <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </section>
    </article>
  );
}
