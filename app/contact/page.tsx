import { ArrowUpRight, Mail, MapPin } from "lucide-react";

const email = "adifuntorum@gbox.ncf.edu.ph";

export default function Contact() {
  return (
    <div className="mx-auto max-w-4xl space-y-12 pb-12">
      <header className="max-w-3xl">
        <h1 className="font-heading text-4xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-6xl">
          Let’s start a <span className="text-yellow-300">conversation.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
          Have a question or an idea to share? I’d be happy to hear from you.
          Send me a note and I’ll get back to you.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-[1.15fr_0.85fr]">
        <section className="flex min-h-[300px] flex-col justify-between rounded-3xl border border-yellow-300/20 bg-yellow-300 p-7 text-zinc-950 sm:p-9">
          <Mail className="size-6" aria-hidden="true" />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-zinc-800/70">Email me</p>
            <h2 className="mt-3 font-heading text-2xl font-semibold leading-snug sm:text-3xl">
              The easiest way to reach me is by email.
            </h2>
            <a
              href={`mailto:${email}`}
              className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-zinc-950 px-5 text-sm font-semibold text-yellow-300 transition hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950"
            >
              {email} <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#111113] p-7 sm:p-9">
          <div className="mb-10 flex size-11 items-center justify-center rounded-2xl bg-white/[0.06] text-yellow-300">
            <MapPin className="size-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">Based in</p>
            <h2 className="mt-3 font-heading text-2xl font-semibold text-white">Naga City</h2>
            <p className="mt-1 text-sm text-zinc-400">Philippines</p>
          </div>
          <p className="mt-10 border-t border-white/10 pt-5 text-sm leading-6 text-zinc-400">
            Thanks for stopping by. I look forward to hearing from you.
          </p>
        </section>
      </div>
    </div>
  );
}
