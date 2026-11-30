import Link from "next/link";
import { talks } from "./talks";
import { allDemos as dmDemos } from "./dm/demos";
import { allDemos as builtInAiDemos } from "./built-in-ai/demos";

// The start page: pick a talk, then its demos.
const count: Record<string, number> = { "/dm": dmDemos.length, "/built-in-ai": builtInAiDemos.length };

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-10">
      <header>
        <h1 className="text-2xl font-semibold">Talk demos</h1>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">Pick a talk to open its demos.</p>
      </header>
      <ul className="grid gap-4 sm:grid-cols-2">
        {talks.map((t) => (
          <li key={t.href}>
            <Link
              href={t.href}
              className="flex h-full flex-col gap-2 rounded-xl border border-zinc-200 p-5 hover:border-indigo-500 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
            >
              <span className="font-mono text-xs uppercase tracking-wider text-indigo-600 dark:text-indigo-400">{t.href}</span>
              <span className="text-lg font-semibold">{t.title}</span>
              <span className="text-sm font-medium text-zinc-500">{t.subtitle}</span>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">{t.text}</p>
              <span className="mt-auto pt-2 text-sm font-semibold">
                {count[t.href] ? `${count[t.href]} demos →` : "Demos coming soon"}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
