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

export function DemoHeader({ title, text }: { title: string; text: string }) {
  return (
    <header>
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="mt-1 text-zinc-600 dark:text-zinc-400">{text}</p>
    </header>
  );
}

export const button =
  "rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50";
export const box = "rounded-xl border border-zinc-200 p-4 dark:border-zinc-800";
export const errorText = (e: unknown) => (e instanceof Error ? `${e.name}: ${e.message}` : String(e));

// The original text a demo works on, always on screen (scrolls when long)
export function SourceText({ text, label = "The original text" }: { text: string; label?: string }) {
  return (
    <div className={`${box} flex flex-col gap-2`}>
      <span className="font-mono text-sm text-zinc-500">{label}</span>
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
