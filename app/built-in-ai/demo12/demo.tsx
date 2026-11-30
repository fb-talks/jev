"use client";

import { useEffect, useRef, useState } from "react";
import { getProofreader, type DownloadProgressEvent, type ProofreadResult, type Proofreader } from "../_lib/ai";
import { DemoHeader, NotSupported, box, button, errorText, TrialNotice } from "../_lib/ui";

const samples = [
  "I seen him yesterday at the store, and he bought two loafs of bread.",
  "Their going to the meeting tomorow, but they dont know were it is.",
  "Me and him has went to the cinema last night and the film were realy good.",
];

// The text with its errors highlighted, as the page does: unchanged parts, then each error in a span.
function Highlighted({ input, result }: { input: string; result: ProofreadResult }) {
  const parts: React.ReactNode[] = [];
  let at = 0;
  for (const [i, c] of result.corrections.entries()) {
    if (c.startIndex > at) parts.push(input.substring(at, c.startIndex));
    parts.push(
      <span key={i} title={c.correction ? `→ ${c.correction}` : undefined} className="rounded bg-red-100 px-0.5 text-red-700 underline decoration-red-500 decoration-wavy dark:bg-red-950 dark:text-red-300">
        {input.substring(c.startIndex, c.endIndex)}
      </span>,
    );
    at = c.endIndex;
  }
  if (at < input.length) parts.push(input.substring(at));
  return <p className="text-lg leading-relaxed">{parts}</p>;
}

// Create the proofreader on a click (its model may need a download), then proofread the text.
export default function Demo({ code }: { code: React.ReactNode }) {
  // the API is in developer trial: without its flag (or the origin trial) it is not there
  const [supported, setSupported] = useState<boolean>();
  useEffect(() => {
    const ok = Boolean(getProofreader());
    queueMicrotask(() => setSupported(ok));
  }, []);
  const [text, setText] = useState(samples[0]);
  const [checked, setChecked] = useState("");
  const [result, setResult] = useState<ProofreadResult>();
  const [progress, setProgress] = useState<number>();
  const [ms, setMs] = useState<number>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const proofreader = useRef<Proofreader | null>(null);

  async function proofread() {
    const P = getProofreader();
    if (!P) return setError("The Proofreader API is not in this browser.");
    setBusy(true);
    setError("");
    setResult(undefined);
    try {
      proofreader.current ??= await P.create({
        expectedInputLanguages: ["en"],
        monitor(m) {
          m.addEventListener("downloadprogress", (e) => setProgress((e as DownloadProgressEvent).loaded));
        },
      });
      const t0 = performance.now();
      const r = await proofreader.current.proofread(text);
      setMs(Math.round(performance.now() - t0));
      setChecked(text);
      setResult(r);
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-10">
      <DemoHeader title="Demo 12 · Proofreader" text="Write with some mistakes: the errors are highlighted (hover for the correction) and the corrected text is ready to replace yours." />

      <TrialNotice flag="proofreader-api" />

      {code}

      {supported === false && <NotSupported api="Proofreader" flag="proofreader-api" />}

      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          {samples.map((s) => (
            <button key={s} onClick={() => setText(s)} className="rounded-full border border-zinc-300 px-3 py-1 text-xs hover:border-indigo-500 dark:border-zinc-700">
              {s.slice(0, 40)}…
            </button>
          ))}
        </div>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} className="rounded-xl border border-zinc-300 bg-transparent p-3 dark:border-zinc-700" />
        <div className="flex flex-wrap items-center gap-3">
          <button className={button} onClick={proofread} disabled={busy || !text.trim()}>
            {busy ? (progress !== undefined && progress < 1 ? `Downloading ${Math.round(progress * 100)}%…` : "Proofreading…") : "Proofread"}
          </button>
          {ms !== undefined && <span className="text-sm text-zinc-500">{ms} ms</span>}
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}

        {result && (
          <>
            <div className={`${box} flex flex-col gap-2`}>
              <span className="font-mono text-sm text-zinc-500">corrections: {result.corrections.length}</span>
              <Highlighted input={checked} result={result} />
            </div>
            <div className={`${box} flex flex-col gap-2`}>
              <span className="font-mono text-sm text-zinc-500">correctedInput</span>
              <p className="text-lg leading-relaxed text-emerald-700 dark:text-emerald-400">{result.correctedInput}</p>
            </div>
            <details className="text-sm text-zinc-500">
              <summary className="cursor-pointer">The raw corrections</summary>
              <pre className="mt-2 overflow-x-auto text-xs">{JSON.stringify(result.corrections, null, 2)}</pre>
            </details>
          </>
        )}
      </section>
    </main>
  );
}
