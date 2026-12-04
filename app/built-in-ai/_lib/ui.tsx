import { usePathname } from "next/navigation";
import { allDemos } from "../demos";
import { availabilities, type Availability } from "./ai";

// Small pieces shared by the built-in AI demos.

// The four values of availability(), the current one highlighted
export function AvailabilityStates({ value }: { value?: Availability | "missing" }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {availabilities.map((a) => (
        <li
          key={a}
          className={`rounded-full border px-3 py-1 font-mono text-sm ${
            value === a
              ? a === "available"
                ? "border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                : "border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
              : "border-zinc-200 text-zinc-400 dark:border-zinc-800"
          }`}
        >
          &quot;{a}&quot;
        </li>
      ))}
    </ul>
  );
}

// Shown when the browser has no such API (another browser, or Chrome without the requirements).
// flag: for the APIs still in developer trial (Writer, Rewriter, Proofreader), the chrome://flags entry that turns them on
export function NotSupported({ api, flag }: { api: string; flag?: string }) {
  return (
    <p className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200">
      <code>{api}</code> is not in this browser.{" "}
      {flag ? (
        <>
          It is in developer trial: open <code>chrome://flags/#{flag}</code>, set it to <b>Enabled</b> and relaunch Chrome
          (or register the site for the origin trial).
        </>
      ) : (
        <>It needs Chrome 138 or later on a desktop that meets the requirements (22 GB free, a GPU with more than 4 GB of VRAM or 16 GB of RAM).</>
      )}
    </p>
  );
}

// The title of a demo, with its section and its place in the talk (from demos.ts, by the current URL)
export function DemoHeader({ title, text }: { title: string; text: string }) {
  const pathname = usePathname();
  const i = allDemos.findIndex((d) => d.href === pathname);
  const demo = allDemos[i];
  return (
    <header className="flex flex-col gap-3 border-b border-zinc-200 pb-6 dark:border-zinc-800">
      {demo && (
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-widest">
          <span className="text-indigo-600 dark:text-indigo-400">{demo.section}</span>
          <span className="h-1 w-1 rounded-full bg-zinc-400 dark:bg-zinc-600" />
          <span className="text-zinc-500">
            {i + 1} / {allDemos.length}
          </span>
        </div>
      )}
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
      <p className="max-w-3xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">{text}</p>
    </header>
  );
}

// the <main> of every demo
export const page = "mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-12 sm:px-20";
export const button =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-indigo-600/25 transition hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none";
export const box = "rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60";
// text inputs, textareas and selects
export const field =
  "rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm shadow-xs outline-none transition focus:border-indigo-500 focus:ring-3 focus:ring-indigo-500/20 dark:border-zinc-700 dark:bg-zinc-950/60";
// the small buttons that fill a field with a sample
export const chip =
  "rounded-full border border-zinc-300 bg-white px-3 py-1 text-xs text-zinc-600 transition hover:border-indigo-500 hover:text-indigo-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-indigo-300";
export const errorText = (e: unknown) => (e instanceof Error ? `${e.name}: ${e.message}` : String(e));

// The original text a demo works on, always on screen (scrolls when long)
export function SourceText({ text, label = "The original text" }: { text: string; label?: string }) {
  return (
    <div className={`${box} flex flex-col gap-2`}>
      <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">{label}</span>
      <p className="max-h-40 overflow-y-auto whitespace-pre-wrap text-sm text-zinc-600 dark:text-zinc-400">{text}</p>
    </div>
  );
}

// Always on screen in the demos of an API in developer trial: how to turn it on
export function TrialNotice({ flag }: { flag: string }) {
  return (
    <p className="flex flex-wrap items-center gap-2 self-start rounded-full bg-amber-100 px-4 py-1.5 text-sm font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-200">
      Developer trial · <code>chrome://flags/#{flag}</code> → Enabled, then relaunch (or the origin trial)
    </p>
  );
}
