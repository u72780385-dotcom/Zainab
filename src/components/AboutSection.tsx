import { portfolioData } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            01 / About
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Engineering with product clarity and craft.
          </h2>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            {portfolioData.about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-3">
            {portfolioData.skills.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-400/60 dark:border-[#1f1f2e] dark:bg-[#12121a] dark:hover:border-indigo-500/40"
              >
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {group.category}
                </h3>
                <ul className="mt-4 space-y-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center gap-2 text-xs text-slate-600 sm:text-sm dark:text-slate-300"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
