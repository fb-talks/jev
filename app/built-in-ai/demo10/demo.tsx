"use client";

import { useEffect, useState } from "react";
import { englishWriting, getWriter, readStream, type WriterOptions } from "../_lib/ai";
import { DemoHeader, NotSupported, box, button, errorText, TrialNotice } from "../_lib/ui";

type Options = Required<Pick<WriterOptions, "tone" | "format" | "length">>;

const choices = {
  tone: ["formal", "neutral", "casual"],
  format: ["plain-text", "markdown"],
  length: ["short", "medium", "long"],
} as const;

const tasks = [
  { task: "An inquiry to my bank about how to enable wire transfers on my account.", context: "I'm a longstanding customer." },
  { task: "A support request: the package arrived but one item is missing.", context: "Order 4821, bought last week, the missing item is a blue mug." },
  { task: "A short review of a coffee shop I liked.", context: "Great espresso, slow service, nice music." },
];

// The task says what to write, the context gives the facts; tone, format and length are fixed at create().
export default function Demo({ code }: { code: React.ReactNode }) {
  // the API is in developer trial: without its flag (or the origin trial) it is not there
  const [supported, setSupported] = useState<boolean>();
  useEffect(() => {
    const ok = Boolean(getWriter());
    queueMicrotask(() => setSupported(ok));
  }, []);
  const [options, setOptions] = useState<Options>({ tone: "formal", format: "plain-text", length: "short" });
  const [task, setTask] = useState(tasks[0].task);
  const [context, setContext] = useState(tasks[0].context);
  const [output, setOutput] = useState("");
  const [ms, setMs] = useState<number>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function write() {
    const W = getWriter();
    if (!W) return setError("The Writer API is not in this browser.");
    setBusy(true);
    setError("");
    setOutput("");
    setMs(undefined);
    try {
      const writer = await W.create({ ...englishWriting, ...options });
      const t0 = performance.now();
      await readStream(writer.writeStreaming(task, { context }), setOutput);
      setMs(Math.round(performance.now() - t0));
      writer.destroy();
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  }

  const field = "rounded-lg border border-zinc-300 bg-transparent p-2 text-sm dark:border-zinc-700";

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-10">
      <DemoHeader title="Demo 10 · Writer" text="Describe what to write and give the facts as context: the Writer drafts it, in the tone, format and length you pick." />

      <TrialNotice flag="writer-api" />

      {code}

      {supported === false && <NotSupported api="Writer" flag="writer-api" />}

      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          {tasks.map((t) => (
            <button key={t.task} onClick={() => { setTask(t.task); setContext(t.context); }} className="rounded-full border border-zinc-300 px-3 py-1 text-xs hover:border-indigo-500 dark:border-zinc-700">
              {t.task.slice(0, 45)}…
            </button>
          ))}
        </div>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-mono text-zinc-500">task: what to write · 1st argument of writeStreaming()</span>
          <textarea value={task} onChange={(e) => setTask(e.target.value)} rows={2} className={field} />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-mono text-zinc-500">context: the facts for this text · {"{ context }"}, 2nd argument</span>
          <input value={context} onChange={(e) => setContext(e.target.value)} className={field} />
        </label>
        <div className="grid gap-3 sm:grid-cols-3">
          {(Object.keys(choices) as (keyof typeof choices)[]).map((k) => (
            <label key={k} className="flex flex-col gap-1 text-sm">
              <span className="font-mono text-zinc-500">{k}</span>
              <select value={options[k]} onChange={(e) => setOptions({ ...options, [k]: e.target.value })} className={field}>
                {choices[k].map((v) => <option key={v}>{v}</option>)}
              </select>
            </label>
          ))}
        </div>
        <button className={`${button} self-start`} onClick={write} disabled={busy || !task.trim()}>
          {busy ? "Writing…" : "Write"}
        </button>
        {error && <p className="text-sm text-red-600">{error}</p>}
        {(output || busy) && (
          <pre className={`${box} whitespace-pre-wrap font-sans text-sm`}>
            {output || "…"}
            {ms !== undefined && <span className="ml-2 text-xs text-zinc-500">{ms} ms</span>}
          </pre>
        )}
      </section>
    </main>
  );
}
