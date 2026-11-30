"use client";

import { useState } from "react";
import { english, getSummarizer, sampleText, type Summarizer } from "../_lib/ai";
import { DemoHeader, box, button, errorText } from "../_lib/ui";

type Run = { text: string; first?: number; total?: number; running: boolean; error?: string };

const idle: Run = { text: "", running: false };

// The same summary two ways: summarize() shows nothing until the end, summarizeStreaming() shows the words as they come.
export default function Demo({ code }: { code: React.ReactNode }) {
  const [context, setContext] = useState("For junior developers.");
  const [whole, setWhole] = useState<Run>(idle);
  const [stream, setStream] = useState<Run>(idle);

  // tldr + long gives a few sentences: long enough to see the stream
  const create = () => getSummarizer()?.create({ ...english, type: "tldr", length: "long", format: "plain-text" });

  async function runWhole() {
    setWhole({ ...idle, running: true });
    try {
      const summarizer = await create();
      if (!summarizer) return setWhole({ ...idle, error: "The Summarizer API is not in this browser." });
      const t0 = performance.now();
      const text = await summarizer.summarize(sampleText, { context });
      const ms = Math.round(performance.now() - t0);
      setWhole({ text, first: ms, total: ms, running: false });
      summarizer.destroy?.();
    } catch (e) {
      setWhole({ ...idle, error: errorText(e) });
    }
  }

  async function runStream() {
    setStream({ ...idle, running: true });
    let summarizer: Summarizer | undefined;
    try {
      summarizer = await create();
      if (!summarizer) return setStream({ ...idle, error: "The Summarizer API is not in this browser." });
      const t0 = performance.now();
      let text = "";
      let first: number | undefined;
      // ReadableStream is async iterable in Chrome: for await, chunk by chunk
      for await (const chunk of summarizer.summarizeStreaming(sampleText, { context }) as unknown as AsyncIterable<string>) {
        first ??= Math.round(performance.now() - t0);
        // each chunk is the new text; if a build sends the whole text so far instead, take it as is
        text = chunk.startsWith(text) && text ? chunk : text + chunk;
        setStream({ text, first, running: true });
      }
      setStream({ text, first, total: Math.round(performance.now() - t0), running: false });
    } catch (e) {
      setStream({ ...idle, error: errorText(e) });
    } finally {
      summarizer?.destroy?.();
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-10">
      <DemoHeader
        title="Demo 5 · summarize() vs summarizeStreaming()"
        text="Same text, same options. Watch when the first words appear on each side: the total time is about the same."
      />

      {code}

      <label className="flex flex-col gap-1 text-sm">
        <span className="font-mono text-zinc-500">context (this call only)</span>
        <input
          value={context}
          onChange={(e) => setContext(e.target.value)}
          className="rounded-lg border border-zinc-300 bg-transparent p-2 dark:border-zinc-700"
        />
      </label>

      <button
        className={`${button} self-start`}
        disabled={whole.running || stream.running}
        onClick={() => {
          runWhole();
          runStream();
        }}
      >
        Run both
      </button>

      <section className="grid gap-4 md:grid-cols-2">
        <Panel title="summarize()" run={whole} onRun={runWhole} />
        <Panel title="summarizeStreaming()" run={stream} onRun={runStream} />
      </section>
    </main>
  );
}

function Panel({ title, run, onRun }: { title: string; run: Run; onRun: () => void }) {
  return (
    <div className={`${box} flex min-h-64 flex-col gap-3`}>
      <div className="flex flex-wrap items-center gap-3">
        <button className={button} onClick={onRun} disabled={run.running}>
          Run
        </button>
        <code className="text-sm">{title}</code>
      </div>
      <div className="flex gap-4 text-sm text-zinc-500">
        <span>First words: <strong>{run.first !== undefined ? `${run.first} ms` : run.running ? "…" : "–"}</strong></span>
        <span>Done: <strong>{run.total !== undefined ? `${run.total} ms` : run.running ? "…" : "–"}</strong></span>
      </div>
      {run.error && <p className="text-sm text-red-600">{run.error}</p>}
      <p className="whitespace-pre-wrap text-sm">{run.text || (run.running ? "…" : "")}</p>
    </div>
  );
}
