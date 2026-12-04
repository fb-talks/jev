import Link from "next/link";
import { allDemos, groups } from "./demos";

// The demos of the Built-in AI in Chrome talk (/built-in-ai), in talk order.
export default function Page() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-6 py-16 sm:px-20">
      <header className="flex flex-col gap-4">
        <span className="self-start rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-300">
          Gemini Nano · on-device · {allDemos.length} demos
        </span>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Built-in AI in Chrome</h1>
        <p className="max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          The AI APIs that run inside the browser. Open these demos in Chrome on a desktop.
        </p>
      </header>
      {groups.map((g) => (
        <section key={g.title} className="flex flex-col gap-4">
          <h2 className="flex items-baseline gap-3 text-sm font-semibold uppercase tracking-widest text-zinc-500">
            {g.title}
            <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {g.demos.map((d) => {
              // "Demo 3 · Check, download, create" → "3" and "Check, download, create"
              const [, n, title] = d.title.match(/^Demo (\d+) · (.*)$/) ?? [null, "", d.title];
              return (
                <li key={d.href}>
                  <Link
                    href={d.href}
                    className="group flex h-full gap-4 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-indigo-500"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600/10 font-mono text-sm font-semibold text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
                      {n}
                    </span>
                    <span className="flex flex-col gap-1">
                      <span className="font-semibold group-hover:text-indigo-600 dark:group-hover:text-indigo-300">{title}</span>
                      <span className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{d.text}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </main>
  );
}
