"use client";

import { useEffect, useRef, useState } from "react";
import {
  decisionProbabilities,
  getDecisionModel,
  type Availability,
  type Decision,
  type DecisionModel,
  type DecisionSchema,
  type DownloadProgressEvent,
} from "../_lib/ai";
import { AvailabilityStates, DemoHeader, box, button, errorText, chip, field, page } from "../_lib/ui";

// Three questions on one support message, answered in a single pass: a choice, a score and a yes/no
const schema: DecisionSchema = {
  expectedInputs: [{ type: "text", languages: ["en"] }],
  questions: [
    {
      id: "category",
      type: "choice",
      prompt: "Which team should handle this support message?",
      options: [
        { label: "bug", description: "Something is broken, crashes or returns errors" },
        { label: "billing", description: "Invoices, payments, refunds or plans" },
        { label: "account", description: "Login, password, access or profile" },
        { label: "feature_request", description: "A request for something new" },
        { label: "other", description: "None of the above" },
      ],
    },
    {
      id: "urgency",
      type: "score",
      prompt: "How urgent is this message, from 1 (can wait) to 4 (critical)?",
      options: [
        { label: "1", description: "Can wait, no impact" },
        { label: "2", description: "Annoying, with a workaround" },
        { label: "3", description: "Blocks some users" },
        { label: "4", description: "Critical: production down, everyone blocked" },
      ],
    },
    {
      id: "contains_secrets",
      type: "boolean",
      prompt: "Does the message contain personal contact info, API keys or passwords?",
    },
  ],
};

const samples = [
  "Urgent: our production database pipeline crashes with a fatal segmentation fault and customers cannot sign in!",
  "I was charged twice for the Pro plan this month, can you refund one of the payments?",
  "It would be great to export the dashboard as a PDF. No rush.",
  "I can't log in since yesterday. My email is mario.rossi@example.com and my password is Summer2026!",
];

// Below this confidence the app should not act on its own: show the options and let a person pick
const THRESHOLD = 0.85;

function Answer({ q, d }: { q: DecisionSchema["questions"][number]; d: Decision }) {
  const sure = d.confidence >= THRESHOLD;
  const score = d.score ?? d.expectedScore;
  return (
    <div className={`${box} flex flex-col gap-3`}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-mono text-sm text-zinc-500">
          {q.id} · {q.type}
        </span>
        <span className={`rounded-full px-3 py-0.5 text-xs font-semibold ${sure ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200"}`}>
          {sure ? "act on it" : "ask the user"}
        </span>
      </div>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">{q.prompt}</p>
      <p className="text-2xl font-semibold">
        {d.label} <span className="text-base font-normal text-zinc-500">confidence {d.confidence.toFixed(2)}</span>
        {score !== undefined && <span className="text-base font-normal text-zinc-500"> · score {score.toFixed(2)}</span>}
      </p>
      <ul className="flex flex-col gap-1">
        {decisionProbabilities(d).map(([label, p]) => (
          <li key={label} className="grid grid-cols-[9rem_1fr_3.5rem] items-center gap-3 text-sm">
            <span className="font-mono">{label}</span>
            <span className="h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
              <span className={`block h-full rounded-full ${label === d.label ? "bg-indigo-600" : "bg-zinc-400"}`} style={{ width: `${Math.max(1, p * 100)}%` }} />
            </span>
            <span className="text-right font-mono text-zinc-500">{p.toFixed(2)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// availability() with the schema on load; create() on a click (it may download the model), then decide()
export default function Demo({ code }: { code: React.ReactNode }) {
  const [state, setState] = useState<Availability | "missing">();
  useEffect(() => {
    const D = getDecisionModel();
    if (!D) {
      queueMicrotask(() => setState("missing"));
      return;
    }
    D.availability(schema).then(setState, () => setState("unavailable"));
  }, []);

  const [text, setText] = useState(samples[0]);
  const [result, setResult] = useState<Record<string, Decision>>();
  const [progress, setProgress] = useState<number>();
  const [ms, setMs] = useState<number>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const model = useRef<DecisionModel | null>(null);

  async function decide() {
    const D = getDecisionModel();
    if (!D) return setError("DecisionModel is not in this browser.");
    setBusy(true);
    setError("");
    setResult(undefined);
    try {
      model.current ??= await D.create({
        ...schema,
        monitor(m) {
          m.addEventListener("downloadprogress", (e) => setProgress((e as DownloadProgressEvent).loaded));
        },
      });
      setState("available");
      const t0 = performance.now();
      const r = await model.current.decide(text);
      setMs(Math.round(performance.now() - t0));
      setResult(r);
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className={page}>
      <DemoHeader
        title="Demo 16 · Decisions API"
        text="A support message, three questions, one pass: which team, how urgent, does it contain secrets. No text generated: a label from your options, with its probabilities."
      />

      <p className="flex flex-wrap items-center gap-2 self-start rounded-full bg-amber-100 px-4 py-1.5 text-sm font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-200">
        Dev trial · <code>chrome://flags/#decisions-api</code> → Enabled, then relaunch (or the Web AI Studio extension)
      </p>

      {code}

      {state === "missing" ? (
        <p className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200">
          <code>DecisionModel</code> is not in this browser. It is an early proposal of the Chrome Built-in AI team, not in the Chrome docs yet: open{" "}
          <code>chrome://flags/#decisions-api</code>, set it to <b>Enabled</b> and relaunch Chrome, or install the{" "}
          <a className="underline" href="https://web-ai.studio/extension" target="_blank" rel="noopener noreferrer">
            Web AI Studio extension
          </a>
          , which adds it to every page.
        </p>
      ) : (
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-sm text-zinc-500">availability(schema)</span>
          <AvailabilityStates value={state} />
        </div>
      )}

      <section className="flex flex-col gap-4">
        {/* the inputs, in one card */}
        <div className={`${box} flex flex-col gap-4`}>
          <div className="flex flex-wrap gap-2">
            {samples.map((s) => (
              <button key={s} onClick={() => setText(s)} className={chip}>
                {s.slice(0, 40)}…
              </button>
            ))}
          </div>
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} className={field} />
          <div className="flex flex-wrap items-center gap-3">
            <button className={button} onClick={decide} disabled={busy || !text.trim() || state === "missing" || state === "unavailable"}>
              {busy ? (progress !== undefined && progress < 1 ? `Downloading ${Math.round(progress * 100)}%…` : "Deciding…") : "Decide"}
            </button>
            {ms !== undefined && <span className="text-sm text-zinc-500">{ms} ms</span>}
            <span className="text-sm text-zinc-500">threshold {THRESHOLD}</span>
          </div>
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}

        {result && (
          <>
            {schema.questions.map((q) => result[q.id] && <Answer key={q.id} q={q} d={result[q.id]} />)}
            <details className="text-sm text-zinc-500">
              <summary className="cursor-pointer">The raw result</summary>
              <pre className="mt-2 overflow-x-auto text-xs">{JSON.stringify(result, null, 2)}</pre>
            </details>
          </>
        )}
      </section>
    </main>
  );
}
