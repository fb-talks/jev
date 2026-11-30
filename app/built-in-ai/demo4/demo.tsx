"use client";

import { useState } from "react";
import { english, getSummarizer, sampleText, type SummarizerOptions } from "../_lib/ai";
import { DemoHeader, box, button, errorText } from "../_lib/ui";

type Options = Required<Pick<SummarizerOptions, "type" | "format" | "length" | "preference" | "sharedContext">>;

const choices = {
  type: ["key-points", "tldr", "teaser", "headline"],
  length: ["short", "medium", "long"],
  format: ["markdown", "plain-text"],
  preference: ["auto", "speed", "capability"],
} as const;

// What short / medium / long mean for each type (slide 05c): maximum values
const expected: Record<Options["type"], string[]> = {
  "key-points": ["3 bullets", "5 bullets", "7 bullets"],
  tldr: ["1 sentence", "3 sentences", "5 sentences"],
  teaser: ["1 sentence", "3 sentences", "5 sentences"],
  headline: ["12 words", "17 words", "22 words"],
};

type Result = { options: Options; summary: string; ms: number };

// The same text, summarized with the options you pick: every run creates a new summarizer, because options can't change.
export default function Demo({ code }: { code: React.ReactNode }) {
  const [options, setOptions] = useState<Options>({
    type: "key-points",
    format: "markdown",
    length: "short",
    preference: "auto",
    sharedContext: "An explainer for web developers.",
  });
  const [text, setText] = useState(sampleText);
  const [results, setResults] = useState<Result[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function run() {
    const Summarizer = getSummarizer();
    if (!Summarizer) return setError("The Summarizer API is not in this browser.");
    setBusy(true);
    setError("");
    try {
      const t0 = performance.now();
      const summarizer = await Summarizer.create({ ...english, ...options });
      const summary = await summarizer.summarize(text);
      summarizer.destroy?.();
      setResults((r) => [{ options, summary, ms: Math.round(performance.now() - t0) }, ...r]);
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-10">
      <DemoHeader
        title="Demo 4 · The options of create()"
        text="Pick type, length, format and preference, and compare the summaries of the same text. The newest result is on top."
      />

      {code}

      <section className="flex flex-col gap-4">
        <div className="grid gap-3 sm:grid-cols-4">
          {(Object.keys(choices) as (keyof typeof choices)[]).map((k) => (
            <label key={k} className="flex flex-col gap-1 text-sm">
              <span className="font-mono text-zinc-500">{k}</span>
              <select
                value={options[k]}
                onChange={(e) => setOptions({ ...options, [k]: e.target.value })}
                className="rounded-lg border border-zinc-300 bg-transparent p-2 dark:border-zinc-700"
              >
                {choices[k].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
          ))}
        </div>

        <label className="flex flex-col gap-1 text-sm">
          <span className="font-mono text-zinc-500">sharedContext</span>
          <input
            value={options.sharedContext}
            onChange={(e) => setOptions({ ...options, sharedContext: e.target.value })}
            className="rounded-lg border border-zinc-300 bg-transparent p-2 dark:border-zinc-700"
          />
        </label>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={6}
          className="rounded-xl border border-zinc-300 bg-transparent p-3 text-sm dark:border-zinc-700"
        />

        <div className="flex flex-wrap items-center gap-3">
          <button className={button} onClick={run} disabled={busy || !text.trim()}>
            {busy ? "Summarizing…" : "Summarize"}
          </button>
          <span className="text-sm text-zinc-500">
            Expected for {options.type}, {options.length}: at most{" "}
            <strong>{expected[options.type][choices.length.indexOf(options.length)]}</strong>
          </span>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        {results.map((r, i) => (
          <article key={results.length - i} className={`${box} flex flex-col gap-2`}>
            <div className="flex flex-wrap gap-2 font-mono text-xs text-zinc-500">
              <span>{r.options.type}</span>·<span>{r.options.length}</span>·<span>{r.options.format}</span>·<span>{r.options.preference}</span>·
              <span>{r.ms} ms</span>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-sm">{r.summary}</pre>
          </article>
        ))}
      </section>
    </main>
  );
}
