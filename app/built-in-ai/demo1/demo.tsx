"use client";

import { useState } from "react";
import { getLanguageModel, getSummarizer, type Availability } from "../_lib/ai";
import { AvailabilityStates, DemoHeader, box, button, errorText } from "../_lib/ui";

type Check = { state?: Availability | "missing"; ms?: number; error?: string };

// Asks each API if its model is ready, without downloading anything: availability() never starts a download.
export default function Demo({ code }: { code: React.ReactNode }) {
  const [summarizer, setSummarizer] = useState<Check>({});
  const [prompt, setPrompt] = useState<Check>({});

  async function check(get: () => Promise<Availability> | undefined, set: (c: Check) => void) {
    const t0 = performance.now();
    try {
      const pending = get();
      if (!pending) return set({ state: "missing" });
      const state = await pending;
      set({ state, ms: Math.round(performance.now() - t0) });
    } catch (e) {
      set({ error: errorText(e) });
    }
  }

  const checkSummarizer = () => check(() => getSummarizer()?.availability(), setSummarizer);
  const checkPrompt = () =>
    check(
      () =>
        getLanguageModel()?.availability({
          expectedInputs: [{ type: "text", languages: ["en", "ja"] }, { type: "image" }],
          expectedOutputs: [{ type: "text", languages: ["en"] }],
        }),
      setPrompt,
    );

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-10">
      <DemoHeader
        title="Demo 1 · Is the model ready?"
        text="availability() tells you if the model can be used, has to be downloaded, is downloading or is ready. It never starts the download."
      />

      {code}

      <section className="flex flex-col gap-4">
        <Row name="Summarizer.availability()" check={summarizer} onCheck={checkSummarizer} />
        <Row name="LanguageModel.availability({ … })" check={prompt} onCheck={checkPrompt} />
        <button className={`${button} self-start bg-zinc-600 hover:bg-zinc-500`} onClick={() => { checkSummarizer(); checkPrompt(); }}>
          Check both
        </button>
      </section>
    </main>
  );
}

function Row({ name, check, onCheck }: { name: string; check: Check; onCheck: () => void }) {
  return (
    <div className={`${box} flex flex-col gap-3`}>
      <div className="flex flex-wrap items-center gap-3">
        <button className={button} onClick={onCheck}>Check</button>
        <code className="text-sm">{name}</code>
        {check.ms !== undefined && <span className="text-sm text-zinc-500">{check.ms} ms</span>}
      </div>
      <AvailabilityStates value={check.state} />
      {check.state === "missing" && <p className="text-sm text-amber-700 dark:text-amber-300">This API is not in this browser.</p>}
      {check.error && <p className="text-sm text-red-600">{check.error}</p>}
    </div>
  );
}
