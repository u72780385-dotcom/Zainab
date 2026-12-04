import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 py-8 dark:border-[#1f1f2e]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8 dark:text-slate-400">
        <p>
          &copy; {year} {portfolioData.name}. Built with Next.js &amp; Tailwind
          CSS.
        </p>
        <div className="flex items-center gap-5">
          {portfolioData.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-indigo-600 dark:hover:text-indigo-400"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
