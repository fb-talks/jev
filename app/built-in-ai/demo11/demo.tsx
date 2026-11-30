"use client";

import { useEffect, useState } from "react";
import { englishWriting, getRewriter, readStream, type RewriterOptions } from "../_lib/ai";
import { DemoHeader, NotSupported, SourceText, box, button, errorText, TrialNotice } from "../_lib/ui";

type Options = Required<Pick<RewriterOptions, "tone" | "length" | "format">>;

const choices = {
  tone: ["more-formal", "as-is", "more-casual"],
  length: ["shorter", "as-is", "longer"],
  format: ["plain-text", "as-is", "markdown"],
} as const;

const samples = [
  "hey, the app keeps crashing when i upload pics. fix it asap pls!! i'm paying for this",
  "This is the worst product I have ever bought. The battery is garbage and your support is useless.",
  "Dear Sir or Madam, I am writing to inform you that I shall be unable to attend the meeting scheduled for Thursday.",
];

type Result = { options: Options; text: string; ms?: number };

// One text, many rewrites: every run is a new rewriter, because the options are fixed at create().
export default function Demo({ code }: { code: React.ReactNode }) {
  // the API is in developer trial: without its flag (or the origin trial) it is not there
  const [supported, setSupported] = useState<boolean>();
  useEffect(() => {
    const ok = Boolean(getRewriter());
    queueMicrotask(() => setSupported(ok));
  }, []);
  const [text, setText] = useState(samples[0]);
  const [context, setContext] = useState("A message to a software vendor support team.");
  const [options, setOptions] = useState<Options>({ tone: "more-formal", length: "as-is", format: "plain-text" });
  const [results, setResults] = useState<Result[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function rewrite() {
    const R = getRewriter();
    if (!R) return setError("The Rewriter API is not in this browser.");
    setBusy(true);
    setError("");
    const opts = options;
    setResults((r) => [{ options: opts, text: "" }, ...r]);
    const update = (patch: Partial<Result>) => setResults((r) => [{ ...r[0], ...patch }, ...r.slice(1)]);
    try {
      const rewriter = await R.create({ ...englishWriting, ...opts });
      const t0 = performance.now();
      await readStream(rewriter.rewriteStreaming(text, { context }), (t) => update({ text: t }));
      update({ ms: Math.round(performance.now() - t0) });
      rewriter.destroy();
    } catch (e) {
      setError(errorText(e));
      setResults((r) => r.slice(1));
    } finally {
      setBusy(false);
    }
  }

  const field = "rounded-lg border border-zinc-300 bg-transparent p-2 text-sm dark:border-zinc-700";

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-10">
      <DemoHeader title="Demo 11 · Rewriter" text="The same message, rewritten with different options. The newest result is on top: compare it with the original." />

      <TrialNotice flag="rewriter-api" />

      {code}

      {supported === false && <NotSupported api="Rewriter" flag="rewriter-api" />}

      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          {samples.map((s) => (
            <button key={s} onClick={() => setText(s)} className="rounded-full border border-zinc-300 px-3 py-1 text-xs hover:border-indigo-500 dark:border-zinc-700">
              {s.slice(0, 40)}…
            </button>
          ))}
        </div>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-mono text-zinc-500">message: the text to rewrite · 1st argument of rewriteStreaming()</span>
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} className={field} />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-mono text-zinc-500">context: what the text is for · {"{ context }"}, 2nd argument</span>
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
        <button className={`${button} self-start`} onClick={rewrite} disabled={busy || !text.trim()}>
          {busy ? "Rewriting…" : "Rewrite"}
        </button>
        {error && <p className="text-sm text-red-600">{error}</p>}

        {results.length > 0 && <SourceText text={text} label="Original" />}
        {results.map((r, i) => (
          <article key={results.length - i} className={`${box} flex flex-col gap-2`}>
            <div className="flex flex-wrap gap-2 font-mono text-xs text-zinc-500">
              <span>{r.options.tone}</span>·<span>{r.options.length}</span>·<span>{r.options.format}</span>
              {r.ms !== undefined && <span>· {r.ms} ms</span>}
            </div>
            <p className="whitespace-pre-wrap text-sm">{r.text || "…"}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
