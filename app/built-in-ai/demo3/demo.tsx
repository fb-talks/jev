"use client";

import { useState } from "react";
import { english, getSummarizer, sampleText, type Availability, type DownloadProgressEvent } from "../_lib/ai";
import { DemoHeader, box, button, errorText } from "../_lib/ui";

type Step = { label: string; detail?: string; status: "todo" | "running" | "done" | "stop" };

const initial: Step[] = [
  { label: "1 · 'Summarizer' in self", status: "todo" },
  { label: "2 · Summarizer.availability()", status: "todo" },
  { label: "3 · Summarizer.create({ monitor })", status: "todo" },
  { label: "4 · summarizer.summarize(text)", status: "todo" },
];

// The steps of slide 05a one after the other, on a click (the click is the user activation that create() may need).
export default function Demo({ code }: { code: React.ReactNode }) {
  const [steps, setSteps] = useState(initial);
  const [progress, setProgress] = useState<number>();
  const [summary, setSummary] = useState("");
  const [busy, setBusy] = useState(false);

  const set = (i: number, s: Partial<Step>) => setSteps((all) => all.map((step, j) => (j === i ? { ...step, ...s } : step)));

  async function run() {
    setBusy(true);
    setSteps(initial);
    setProgress(undefined);
    setSummary("");
    try {
      set(0, { status: "running" });
      const Summarizer = getSummarizer();
      if (!Summarizer) return set(0, { status: "stop", detail: "Not in this browser" });
      set(0, { status: "done", detail: "Supported" });

      set(1, { status: "running" });
      const availability: Availability = await Summarizer.availability(english);
      if (availability === "unavailable") return set(1, { status: "stop", detail: '"unavailable": stop here' });
      set(1, { status: "done", detail: `"${availability}"` });

      set(2, { status: "running", detail: availability === "available" ? "Model already on the device" : "Downloading the model…" });
      const t0 = performance.now();
      const summarizer = await Summarizer.create({
        ...english,
        monitor(m) {
          m.addEventListener("downloadprogress", (e) => {
            const loaded = (e as DownloadProgressEvent).loaded;
            setProgress(loaded);
            // at 100% create() still waits while Chrome loads the model into memory (slow the first time)
            if (loaded === 1) set(2, { detail: "Downloaded, loading the model into memory…" });
          });
        },
      });
      set(2, { status: "done", detail: `Ready in ${Math.round(performance.now() - t0)} ms` });

      set(3, { status: "running" });
      const t1 = performance.now();
      setSummary(await summarizer.summarize(sampleText));
      set(3, { status: "done", detail: `${Math.round(performance.now() - t1)} ms` });
      summarizer.destroy?.();
    } catch (e) {
      setSteps((all) => all.map((s) => (s.status === "running" ? { ...s, status: "stop", detail: errorText(e) } : s)));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-10">
      <DemoHeader
        title="Demo 3 · Check, download, create"
        text="Is the API there, is the model ready, create the summarizer (downloading the model if needed), then a first summary."
      />

      {code}

      <section className="flex flex-col gap-4">
        <button className={`${button} self-start`} onClick={run} disabled={busy}>
          {busy ? "Running…" : "Run the four steps"}
        </button>

        <ol className="flex flex-col gap-2">
          {steps.map((s, i) => (
            <li key={s.label} className={`${box} flex flex-col gap-2`}>
              <div className="flex flex-wrap items-center gap-3">
                <span>{{ todo: "○", running: "◌", done: "✓", stop: "✕" }[s.status]}</span>
                <code className="text-sm">{s.label}</code>
                {s.detail && <span className={`text-sm ${s.status === "stop" ? "text-red-600" : "text-zinc-500"}`}>{s.detail}</span>}
              </div>
              {i === 2 && progress !== undefined && (
                <div className="flex items-center gap-3">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                    <div className="h-full bg-indigo-600 transition-all" style={{ width: `${progress * 100}%` }} />
                  </div>
                  <span className="w-14 text-right font-mono text-sm">{Math.round(progress * 100)}%</span>
                </div>
              )}
            </li>
          ))}
        </ol>

        {summary && <pre className={`${box} whitespace-pre-wrap font-sans text-sm`}>{summary}</pre>}

        <details className="text-sm text-zinc-500">
          <summary className="cursor-pointer">The text being summarized</summary>
          <p className="mt-2 whitespace-pre-wrap">{sampleText}</p>
        </details>
      </section>
    </main>
  );
}
