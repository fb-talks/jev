"use client";

import { useEffect, useState } from "react";
import { english, getSummarizer, readStream, sampleText, type Summarizer } from "../_lib/ai";
import { DemoHeader, box, button, errorText } from "../_lib/ui";

// started: when the call started; first: ms to the first words on screen; total: ms to the end
type Run = { text: string; started?: number; first?: number; total?: number; running: boolean; preparing?: boolean; error?: string };

const idle: Run = { text: "", running: false };

// The same summary two ways. The total time is about the same: what changes is how long the user looks at an
// empty box. summarize() shows nothing until the end, summarizeStreaming() shows the words as they are written.
export default function Demo({ code }: { code: React.ReactNode }) {
  const [context, setContext] = useState("For junior developers.");
  const [whole, setWhole] = useState<Run>(idle);
  const [stream, setStream] = useState<Run>(idle);
  const [now, setNow] = useState(0);

  // a clock for the live counters and bars, only while something runs
  const running = whole.running || stream.running;
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setNow(performance.now()), 50);
    return () => clearInterval(id);
  }, [running]);

  // tldr + long gives a few sentences: long enough to see the stream
  const create = () => getSummarizer()?.create({ ...english, type: "tldr", length: "long", format: "plain-text" });

  async function runWhole() {
    let summarizer: Summarizer | undefined;
    try {
      // create() is not timed: the first time it also loads the model into memory, which takes a while
      setWhole({ ...idle, running: true, preparing: true });
      summarizer = await create();
      if (!summarizer) return setWhole({ ...idle, error: "The Summarizer API is not in this browser." });
      const started = performance.now();
      setWhole({ ...idle, running: true, started });
      const text = await summarizer.summarize(sampleText, { context });
      const ms = Math.round(performance.now() - started);
      setWhole({ text, started, first: ms, total: ms, running: false });
    } catch (e) {
      setWhole({ ...idle, error: errorText(e) });
    } finally {
      summarizer?.destroy?.();
    }
  }

  async function runStream() {
    let summarizer: Summarizer | undefined;
    try {
      // create() is not timed: the first time it also loads the model into memory, which takes a while
      setStream({ ...idle, running: true, preparing: true });
      summarizer = await create();
      if (!summarizer) return setStream({ ...idle, error: "The Summarizer API is not in this browser." });
      const started = performance.now();
      setStream({ ...idle, running: true, started });
      let first: number | undefined;
      const text = await readStream(summarizer.summarizeStreaming(sampleText, { context }), (t) => {
        first ??= Math.round(performance.now() - started);
        setStream({ text: t, started, first, running: true });
      });
      setStream({ text, started, first, total: Math.round(performance.now() - started), running: false });
    } catch (e) {
      setStream({ ...idle, error: errorText(e) });
    } finally {
      summarizer?.destroy?.();
    }
  }

  // one scale for both bars: the longest time so far
  const elapsed = (r: Run) => r.total ?? (r.running && r.started ? Math.max(0, now - r.started) : 0);
  const scale = Math.max(elapsed(whole), elapsed(stream), 1);

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-10">
      <DemoHeader
        title="Demo 5 · summarize() vs summarizeStreaming()"
        text="The same summary, two ways. The total time is about the same: what changes is how long the user looks at an empty box. Grey = waiting with nothing on screen, pink = text on screen."
      />

      {code}

      {/* the input: always on screen, so it is clear what gets summarized */}
      <div className={`${box} flex flex-col gap-2`}>
        <span className="font-mono text-sm text-zinc-500">The text to summarize (the same for both)</span>
        <p className="max-h-40 overflow-y-auto whitespace-pre-wrap text-sm text-zinc-600 dark:text-zinc-400">{sampleText}</p>
      </div>

      <label className="flex flex-col gap-1 text-sm">
        <span className="font-mono text-zinc-500">context: who the summary is for. Not summarized: it only tells the model how to write it</span>
        <input
          value={context}
          onChange={(e) => setContext(e.target.value)}
          className="rounded-lg border border-zinc-300 bg-transparent p-2 dark:border-zinc-700"
        />
      </label>

      <button
        className={`${button} self-start`}
        disabled={running}
        // one after the other: the model does one request at a time, together the second would wait for the first
        onClick={async () => {
          await runWhole();
          await runStream();
        }}
      >
        Run both, one after the other
      </button>

      <section className="grid gap-4 md:grid-cols-2">
        <Panel title="summarize()" hint="Nothing yet: the whole summary arrives at the end." run={whole} elapsed={elapsed(whole)} scale={scale} onRun={runWhole} />
        <Panel title="summarizeStreaming()" hint="Waiting for the first words…" run={stream} elapsed={elapsed(stream)} scale={scale} onRun={runStream} />
      </section>

    </main>
  );
}

function Panel({ title, hint, run, elapsed, scale, onRun }: { title: string; hint: string; run: Run; elapsed: number; scale: number; onRun: () => void }) {
  // the bar: grey until the first words, pink after
  const waited = run.first ?? elapsed;
  const shown = Math.max(0, elapsed - waited);
  return (
    <div className={`${box} flex min-h-80 flex-col gap-3`}>
      <div className="flex flex-wrap items-center gap-3">
        <button className={button} onClick={onRun} disabled={run.running}>
          Run
        </button>
        <code className="text-sm">{title}</code>
      </div>

      <div className="flex flex-col gap-1">
        <div className="flex h-3 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-900">
          <div className="h-full bg-zinc-400" style={{ width: `${(waited / scale) * 100}%` }} />
          <div className="h-full bg-pink-500" style={{ width: `${(shown / scale) * 100}%` }} />
        </div>
        <div className="flex gap-4 text-sm text-zinc-500">
          <span>
            Empty box: <strong>{elapsed || run.first !== undefined ? `${(waited / 1000).toFixed(1)} s` : "–"}</strong>
          </span>
          <span>
            Done: <strong>{run.total !== undefined ? `${(run.total / 1000).toFixed(1)} s` : run.running ? "…" : "–"}</strong>
          </span>
        </div>
      </div>

      {run.error && <p className="text-sm text-red-600">{run.error}</p>}
      {run.preparing ? (
        <p className="flex-1 rounded-lg border border-dashed border-zinc-300 p-4 text-sm text-zinc-400 dark:border-zinc-700">
          Preparing the summarizer: create(), not timed (the first time it loads the model into memory)…
        </p>
      ) : run.text ? (
        <p className="whitespace-pre-wrap text-sm">{run.text}</p>
      ) : (
        run.running && <p className="flex-1 rounded-lg border border-dashed border-zinc-300 p-4 text-sm text-zinc-400 dark:border-zinc-700">{hint}</p>
      )}
    </div>
  );
}
