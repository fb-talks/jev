"use client";

import { useEffect, useState } from "react";
import { english, getSummarizer, type Availability, type DownloadProgressEvent } from "../_lib/ai";
import { AvailabilityStates, DemoHeader, NotSupported, box, button, errorText } from "../_lib/ui";

type Attempt = { when: string; active: boolean; state?: Availability; status: "waiting" | "ok" | "error"; result?: string; progress?: number; startedAt: number; seconds?: number };

// navigator.userActivation, live, and create() on a click: the click is the gesture that lets the download start.
// Each attempt shows the state it started from, the download progress while it waits, and how it ended.
export default function Demo({ code }: { code: React.ReactNode }) {
  const [supported, setSupported] = useState<boolean>();
  const [state, setState] = useState<Availability>();
  const [active, setActive] = useState(false);
  const [beenActive, setBeenActive] = useState(false);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [now, setNow] = useState(0);
  const waiting = attempts.some((a) => a.status === "waiting");

  // isActive is true for a few seconds after a click or a key press: poll it to show it changing
  useEffect(() => {
    const id = setInterval(() => {
      setActive(navigator.userActivation.isActive);
      setBeenActive(navigator.userActivation.hasBeenActive);
      setNow(Date.now()); // the seconds counter of a create() that is still waiting
    }, 100);
    return () => clearInterval(id);
  }, []);

  // availability() again every 2 s: you see "downloading" turn into "available"
  useEffect(() => {
    const Summarizer = getSummarizer();
    if (!Summarizer) return;
    const read = () => Summarizer.availability(english).then(setState, () => {});
    read();
    const id = setInterval(read, 2000);
    return () => clearInterval(id);
  }, []);

  async function attempt(when: string) {
    const Summarizer = getSummarizer();
    if (!Summarizer) return;
    const isActive = navigator.userActivation.isActive;
    const start = await Summarizer.availability(english);
    setState(start);

    // the attempt is on screen right away, also while create() waits for the download
    let index = 0;
    setAttempts((a) => {
      index = a.length;
      return [...a, { when, active: isActive, state: start, status: "waiting", startedAt: Date.now() }];
    });
    const update = (patch: Partial<Attempt>) => setAttempts((a) => a.map((x, i) => (i === index ? { ...x, ...patch } : x)));

    try {
      const summarizer = await Summarizer.create({
        ...english,
        monitor(m) {
          m.addEventListener("downloadprogress", (e) => update({ progress: (e as DownloadProgressEvent).loaded }));
        },
      });
      summarizer.destroy?.();
      update({ status: "ok", result: "create() worked" });
      setAttempts((all) => all.map((x, i) => (i === index ? { ...x, seconds: Math.round((Date.now() - x.startedAt) / 1000) } : x)));
    } catch (e) {
      update({ status: "error", result: errorText(e) });
    }
    setState(await Summarizer.availability(english));
  }

  // nothing runs by itself: create() starts only from the button, so the download is seen starting on the click
  useEffect(() => {
    const ok = Boolean(getSummarizer());
    queueMicrotask(() => setSupported(ok));
  }, []);

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-10">
      <DemoHeader
        title="Demo 2 · User activation"
        text='"downloadable": without a gesture create() is refused. "downloading": create() waits for the download to end. "available": it works anyway.'
      />

      {code}

      {supported === false && <NotSupported api="Summarizer" />}

      <section className="flex flex-col gap-4">
        <div className={`${box} flex flex-wrap items-center gap-6`}>
          <Flag label="navigator.userActivation.isActive" on={active} />
          <Flag label="navigator.userActivation.hasBeenActive" on={beenActive} />
        </div>

        <div className={`${box} flex flex-col gap-3`}>
          <span className="text-sm text-zinc-500">Summarizer.availability(), every 2 s</span>
          <AvailabilityStates value={state} />
        </div>

        {/* one create() at a time: they would all wait for the same download, each with its own progress bar */}
        <button className={`${button} self-start`} disabled={!supported || waiting} onClick={() => attempt("On a click")}>
          {waiting ? "Waiting for the download…" : "Summarizer.create() on a click"}
        </button>

        <ol className="flex flex-col gap-2">
          {attempts.map((a, i) => (
            <li key={i} className={`${box} flex flex-col gap-2 text-sm`}>
              <div className="flex flex-wrap items-center gap-3">
                <strong>{a.when}</strong>
                <span className="font-mono text-zinc-500">isActive: {String(a.active)}</span>
                <span className="font-mono text-zinc-500">from &quot;{a.state}&quot;</span>
                {a.status === "waiting" && (
                  <span className="text-indigo-500">
                    {/* after the download, create() still waits while Chrome loads the model into memory (slow the first time) */}
                    {a.progress === 1 || a.state === "available" ? "model downloaded, loading it into memory…" : "create() is waiting for the download…"}{" "}
                    <span className="font-mono">{Math.max(0, Math.round((now - a.startedAt) / 1000))} s</span>
                  </span>
                )}
                {a.seconds !== undefined && <span className="font-mono text-zinc-500">{a.seconds} s</span>}
                {a.result && <span className={a.status === "ok" ? "text-emerald-600" : "text-red-600"}>{a.result}</span>}
              </div>
              {a.progress !== undefined && (
                <div className="flex items-center gap-3">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                    <div className="h-full bg-indigo-600 transition-all" style={{ width: `${a.progress * 100}%` }} />
                  </div>
                  <span className="w-14 text-right font-mono">{Math.round(a.progress * 100)}%</span>
                </div>
              )}
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}

function Flag({ label, on }: { label: string; on: boolean }) {
  return (
    <span className="flex items-center gap-2 font-mono text-sm">
      <span className={`h-3 w-3 rounded-full ${on ? "bg-emerald-500" : "bg-zinc-300 dark:bg-zinc-700"}`} />
      {label}: <strong>{String(on)}</strong>
    </span>
  );
}
