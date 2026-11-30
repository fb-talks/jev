"use client";

import { useState } from "react";
import { getLanguageModel, textIO } from "../_lib/ai";
import { DemoHeader, box, button, errorText } from "../_lib/ui";

// Reviews written for the demo
const reviews = [
  "These running shoes are light and comfy, but the left one squeaks on every step. Still wearing them.",
  "Noise cancelling is amazing on the train. Battery died after two days though, way less than promised.",
  "The coffee machine broke after one week. Customer service never answered. Avoid.",
  "Perfect espresso every morning, easy to clean, worth every cent!",
  "Ordered a phone case, got a phone case. It's fine.",
];

const schema = {
  type: "object",
  properties: {
    product: { type: "string", enum: ["shoes", "headphones", "coffee machine", "other"] },
    sentiment: { type: "string", enum: ["positive", "negative", "mixed"] },
    stars: { type: "integer", minimum: 1, maximum: 5 },
    issue: { type: "string" },
  },
  required: ["product", "sentiment", "stars", "issue"],
};

type Row = { review: string; json?: string; data?: { product: string; sentiment: string; stars: number; issue: string }; ms?: number; error?: string };

// Every review goes through the same session with the same schema: the answer is JSON that your code can use.
export default function Demo({ code }: { code: React.ReactNode }) {
  const [rows, setRows] = useState<Row[]>(reviews.map((review) => ({ review })));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function run() {
    const LM = getLanguageModel();
    if (!LM) return setError("The Prompt API is not in this browser.");
    setBusy(true);
    setError("");
    setRows(reviews.map((review) => ({ review })));
    try {
      const session = await LM.create({
        ...textIO,
        initialPrompts: [{ role: "system", content: "You classify customer reviews. issue: the main problem in a few words, or 'none'." }],
      });
      for (const [i, review] of reviews.entries()) {
        const t0 = performance.now();
        try {
          // clone(): each review starts from the system prompt, without the previous reviews in its context
          const s = await session.clone();
          const json = await s.prompt(review, { responseConstraint: schema });
          s.destroy();
          const ms = Math.round(performance.now() - t0);
          setRows((all) => all.map((r, j) => (j === i ? { ...r, json, data: JSON.parse(json), ms } : r)));
        } catch (e) {
          setRows((all) => all.map((r, j) => (j === i ? { ...r, error: errorText(e) } : r)));
        }
      }
      session.destroy();
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  }

  const color = (s?: string) => (s === "positive" ? "text-emerald-600" : s === "negative" ? "text-red-600" : "text-amber-600");

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-10">
      <DemoHeader
        title="Demo 11 · Structured output"
        text="Five reviews, one JSON Schema: the model must answer with JSON that matches it, so JSON.parse never fails and the values are always one of the allowed ones."
      />

      {code}

      <section className="flex flex-col gap-4">
        <button className={`${button} self-start`} onClick={run} disabled={busy}>
          {busy ? "Classifying…" : "Classify the reviews"}
        </button>
        {error && <p className="text-sm text-red-600">{error}</p>}

        <ol className="flex flex-col gap-2">
          {rows.map((r, i) => (
            <li key={i} className={`${box} grid gap-3 md:grid-cols-[1fr_1fr] md:items-center`}>
              <span className="text-sm">{r.review}</span>
              <div className="flex flex-col gap-1">
                {r.data && (
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="rounded-full border border-zinc-300 px-2 py-0.5 dark:border-zinc-700">{r.data.product}</span>
                    <span className={`font-semibold ${color(r.data.sentiment)}`}>{r.data.sentiment}</span>
                    <span>{"★".repeat(r.data.stars)}{"☆".repeat(5 - r.data.stars)}</span>
                    <span className="text-zinc-500">{r.data.issue}</span>
                    <span className="text-xs text-zinc-500">{r.ms} ms</span>
                  </div>
                )}
                {r.json && <code className="break-all text-xs text-zinc-500">{r.json}</code>}
                {r.error && <span className="text-sm text-red-600">{r.error}</span>}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
