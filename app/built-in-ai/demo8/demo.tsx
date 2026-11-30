"use client";

import { useEffect, useRef, useState } from "react";
import { getLanguageDetector, languageName, type Detection, type DownloadProgressEvent, type LanguageDetector } from "../_lib/ai";
import { DemoHeader, NotSupported, box, button, errorText } from "../_lib/ui";

// Texts to try: a long one, short ones, a single word, two languages mixed
const examples = [
  "Hallo und herzlich willkommen!",
  "Ciao, come stai? Ci vediamo domani in ufficio.",
  "Ok",
  "Gift",
  "Merci beaucoup, see you tomorrow!",
  "Me gustaría reservar una mesa para dos personas esta noche.",
];

// The detector is created once (on a click: it may download the model), then every keystroke runs detect().
export default function Demo({ code }: { code: React.ReactNode }) {
  const [supported, setSupported] = useState<boolean>();
  const detector = useRef<LanguageDetector | null>(null);
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState<number>();
  const [text, setText] = useState(examples[0]);
  const [results, setResults] = useState<Detection[]>([]);
  const [ms, setMs] = useState<number>();
  const [threshold, setThreshold] = useState(0.7);
  const [error, setError] = useState("");

  useEffect(() => {
    const ok = Boolean(getLanguageDetector());
    queueMicrotask(() => setSupported(ok));
  }, []);

  async function create() {
    const D = getLanguageDetector();
    if (!D) return;
    try {
      detector.current = await D.create({
        monitor(m) {
          m.addEventListener("downloadprogress", (e) => setProgress((e as DownloadProgressEvent).loaded));
        },
      });
      setReady(true);
      detect(text);
    } catch (e) {
      setError(errorText(e));
    }
  }

  async function detect(value: string) {
    setText(value);
    if (!detector.current || !value.trim()) return setResults([]);
    const t0 = performance.now();
    try {
      const r = await detector.current.detect(value);
      setMs(Math.round(performance.now() - t0));
      setResults(r.slice(0, 5));
    } catch (e) {
      setError(errorText(e));
    }
  }

  const top = results[0];
  const sure = top && top.confidence >= threshold;

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-10">
      <DemoHeader
        title="Demo 8 · Language Detector"
        text="Type, or pick an example: the top 5 languages with their confidence. Try a single word to see why short texts need a threshold."
      />

      {code}

      {supported === false && <NotSupported api="LanguageDetector" />}

      <section className="flex flex-col gap-4">
        {!ready && (
          <div className="flex flex-wrap items-center gap-3">
            <button className={button} onClick={create} disabled={!supported}>
              LanguageDetector.create()
            </button>
            {progress !== undefined && <span className="font-mono text-sm">{Math.round(progress * 100)}%</span>}
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {examples.map((e) => (
            <button
              key={e}
              onClick={() => detect(e)}
              className="rounded-full border border-zinc-300 px-3 py-1 text-sm hover:border-indigo-500 dark:border-zinc-700"
            >
              {e}
            </button>
          ))}
        </div>

        <textarea
          value={text}
          onChange={(e) => detect(e.target.value)}
          rows={3}
          className="rounded-xl border border-zinc-300 bg-transparent p-3 dark:border-zinc-700"
        />

        <label className="flex items-center gap-3 text-sm">
          <span className="text-zinc-500">Threshold</span>
          <input type="range" min={0} max={1} step={0.05} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} />
          <span className="font-mono">{threshold.toFixed(2)}</span>
        </label>

        {error && <p className="text-sm text-red-600">{error}</p>}

        {ready && top && (
          <div className={`${box} flex flex-col gap-2`}>
            <p className="text-lg">
              {sure ? (
                <>
                  <strong>{languageName(top.detectedLanguage)}</strong>{" "}
                  <span className="font-mono text-sm text-zinc-500">({top.detectedLanguage})</span>
                </>
              ) : (
                <strong className="text-amber-600">unknown: below the threshold</strong>
              )}
              {ms !== undefined && <span className="ml-3 text-sm text-zinc-500">{ms} ms</span>}
            </p>
            {results.map((r, i) => (
              <div key={r.detectedLanguage} className="grid grid-cols-[3rem_1fr_6rem] items-center gap-3 font-mono text-sm">
                <span className={i === 0 ? "font-bold text-indigo-600" : ""}>{r.detectedLanguage}</span>
                <div className="h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                  <div className={`h-full ${i === 0 ? "bg-indigo-600" : "bg-zinc-400"}`} style={{ width: `${r.confidence * 100}%` }} />
                </div>
                <span className="text-right">{r.confidence.toFixed(4)}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
