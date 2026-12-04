import { portfolioData } from "@/data/portfolio";
import { ArrowUpRightIcon, MailIcon } from "./Icons";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 dark:border-[#1f1f2e]">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-70 dark:opacity-100" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/20 via-violet-500/15 to-cyan-500/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-medium text-indigo-700 dark:text-indigo-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>{portfolioData.availability}</span>
            <span className="text-slate-400 dark:text-slate-500">·</span>
            <span className="font-mono">{portfolioData.location}</span>
          </div>

          <p className="mb-3 font-mono text-sm font-medium tracking-wide text-indigo-600 dark:text-indigo-400">
            Hi, I&apos;m{" "}
            <span className="font-semibold text-slate-900 dark:text-white">
              {portfolioData.name}
            </span>{" "}
            — {portfolioData.role}
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            {portfolioData.headline}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {portfolioData.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:-translate-y-0.5 hover:bg-indigo-500"
            >
              View Selected Work
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-[#2a2a3c] dark:bg-[#12121a] dark:text-slate-200 dark:hover:border-indigo-500/60 dark:hover:text-indigo-300"
            >
              <MailIcon className="h-4 w-4" />
              Get in Touch
            </a>
          </div>

          <dl className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-slate-200/80 pt-8 dark:border-[#1f1f2e]">
            {portfolioData.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-mono text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
