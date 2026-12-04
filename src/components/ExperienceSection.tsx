import { portfolioData } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          03 / Experience
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Where I&apos;ve shipped production software.
        </h2>
      </div>

      <div className="mt-10 space-y-6">
        {portfolioData.experience.map((item) => (
          <div
            key={`${item.company}-${item.period}`}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-[#1f1f2e] dark:bg-[#12121a]"
          >
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {item.role}
                </h3>
                <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                  {item.company}
                  <span className="text-slate-400 dark:text-slate-500"> · </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {item.location}
                  </span>
                </p>
              </div>
              <span className="w-fit rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs text-slate-600 dark:border-[#2a2a3c] dark:bg-[#171722] dark:text-slate-300">
                {item.period}
              </span>
            </div>

            <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
              {item.summary}
            </p>

            <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 dark:border-[#1f1f2e]">
              {item.achievements.map((achievement) => (
                <li
                  key={achievement}
                  className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
