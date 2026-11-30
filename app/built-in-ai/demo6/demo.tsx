"use client";

import { useState } from "react";
import { getSummarizer, sampleText, type Availability } from "../_lib/ai";
import { AvailabilityStates, DemoHeader, SourceText, box, button, errorText } from "../_lib/ui";

// The five languages of the docs, plus Italian: not supported, to see the refusal
const languages = [
  { code: "en", name: "English" },
  { code: "ja", name: "Japanese" },
  { code: "es", name: "Spanish" },
  { code: "de", name: "German" },
  { code: "fr", name: "French" },
  { code: "it", name: "Italian (not supported)" },
];

// The English demo text, summarized in the language you pick; availability() first, for that exact combination.
export default function Demo({ code }: { code: React.ReactNode }) {
  const [input, setInput] = useState(["en"]);
  const [output, setOutput] = useState("es");
  const [state, setState] = useState<Availability>();
  const [summary, setSummary] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const options = () => ({ type: "key-points" as const, expectedInputLanguages: input, outputLanguage: output, expectedContextLanguages: ["en"] });

  async function run() {
    const Summarizer = getSummarizer();
    if (!Summarizer) return setError("The Summarizer API is not in this browser.");
    setBusy(true);
    setError("");
    setSummary("");
    setState(undefined);
    try {
      const availability = await Summarizer.availability(options());
      setState(availability);
      if (availability === "unavailable") return;
      const summarizer = await Summarizer.create(options());
      setSummary(await summarizer.summarize(sampleText));
      summarizer.destroy?.();
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  }

  const toggle = (c: string) => setInput((l) => (l.includes(c) ? l.filter((x) => x !== c) : [...l, c]));

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-10">
      <DemoHeader
        title="Demo 6 · Languages"
        text="Pick the input and output languages: availability() answers for that combination, and an unsupported one is refused before anything runs."
      />

      {code}

      <section className="flex flex-col gap-4">
        <SourceText text={sampleText} label="The original text (in English), summarized in the language you pick" />

        <div className={`${box} flex flex-col gap-2`}>
          <span className="font-mono text-sm text-zinc-500">expectedInputLanguages</span>
          <div className="flex flex-wrap gap-3">
            {languages.map((l) => (
              <label key={l.code} className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={input.includes(l.code)} onChange={() => toggle(l.code)} />
                <code>{l.code}</code> {l.name}
              </label>
            ))}
          </div>
        </div>

        <label className="flex flex-col gap-1 text-sm">
          <span className="font-mono text-zinc-500">outputLanguage</span>
          <select
            value={output}
            onChange={(e) => setOutput(e.target.value)}
            className="self-start rounded-lg border border-zinc-300 bg-transparent p-2 dark:border-zinc-700"
          >
            {languages.map((l) => (
              <option key={l.code} value={l.code}>
                {l.code} · {l.name}
              </option>
            ))}
          </select>
        </label>

        <button className={`${button} self-start`} onClick={run} disabled={busy || !input.length}>
          {busy ? "Working…" : "Check and summarize"}
        </button>

        <div className={`${box} flex flex-col gap-2`}>
          <span className="text-sm text-zinc-500">Summarizer.availability(options)</span>
          <AvailabilityStates value={state} />
          {state === "unavailable" && <p className="text-sm text-red-600">Refused up front: this combination is not supported.</p>}
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}
        {summary && <pre className={`${box} whitespace-pre-wrap font-sans text-sm`}>{summary}</pre>}
      </section>
    </main>
  );
}
