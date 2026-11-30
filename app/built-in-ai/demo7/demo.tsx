"use client";

import { useEffect, useState } from "react";
import {
  getTranslator,
  languageName,
  readStream,
  translatorLanguages,
  type Availability,
  type DownloadProgressEvent,
  type Translator,
} from "../_lib/ai";
import { AvailabilityStates, DemoHeader, NotSupported, box, button, errorText } from "../_lib/ui";

const sample = "Hi! My order arrived yesterday, but the box was damaged and one of the cups is broken. Can you send me a replacement, or should I return the whole set?";

// One translator per language pair: pick the pair, check it, create it (downloading the language pack), translate.
export default function Demo({ code }: { code: React.ReactNode }) {
  const [supported, setSupported] = useState<boolean>();
  const [source, setSource] = useState("en");
  const [target, setTarget] = useState("it");
  const [state, setState] = useState<Availability>();
  const [progress, setProgress] = useState<number>();
  const [translator, setTranslator] = useState<{ pair: string; t: Translator }>();
  const [text, setText] = useState(sample);
  const [output, setOutput] = useState("");
  const [ms, setMs] = useState<number>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const pair = `${source}→${target}`;
  const ready = translator?.pair === pair;

  // availability() for the pair on screen, every time the pair changes: it never downloads anything
  useEffect(() => {
    const T = getTranslator();
    queueMicrotask(() => setSupported(Boolean(T)));
    if (!T) return;
    T.availability({ sourceLanguage: source, targetLanguage: target }).then(setState, (e) => setError(errorText(e)));
  }, [source, target]);

  async function create() {
    const T = getTranslator();
    if (!T) return;
    setBusy(true);
    setError("");
    setProgress(undefined);
    try {
      translator?.t.destroy?.();
      const t = await T.create({
        sourceLanguage: source,
        targetLanguage: target,
        monitor(m) {
          m.addEventListener("downloadprogress", (e) => setProgress((e as DownloadProgressEvent).loaded));
        },
      });
      setTranslator({ pair, t });
      setState(await T.availability({ sourceLanguage: source, targetLanguage: target }));
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  }

  async function translate(streaming: boolean) {
    if (!translator) return;
    setBusy(true);
    setError("");
    setOutput("");
    const t0 = performance.now();
    try {
      if (streaming) await readStream(translator.t.translateStreaming(text), setOutput);
      else setOutput(await translator.t.translate(text));
      setMs(Math.round(performance.now() - t0));
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  }

  const select = (value: string, onChange: (v: string) => void) => (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={busy}
      className="rounded-lg border border-zinc-300 bg-transparent p-2 dark:border-zinc-700"
    >
      {translatorLanguages.map((l) => (
        <option key={l} value={l}>
          {l} · {languageName(l)}
        </option>
      ))}
    </select>
  );

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-10">
      <DemoHeader
        title="Demo 7 · Translator"
        text='One translator per language pair. Every pair reports "downloadable" until a site creates a translator for it: a page cannot learn which language packs you already have.'
      />

      {code}

      {supported === false && <NotSupported api="Translator" />}

      <section className="flex flex-col gap-4">
        <div className={`${box} flex flex-wrap items-center gap-3`}>
          <span className="font-mono text-sm text-zinc-500">sourceLanguage</span>
          {select(source, setSource)}
          <span>→</span>
          <span className="font-mono text-sm text-zinc-500">targetLanguage</span>
          {select(target, setTarget)}
        </div>

        <div className={`${box} flex flex-col gap-3`}>
          <span className="text-sm text-zinc-500">Translator.availability({`{ ${pair} }`})</span>
          <AvailabilityStates value={state} />
          <div className="flex flex-wrap items-center gap-3">
            <button className={button} onClick={create} disabled={busy || !supported || ready}>
              {ready ? `Translator ${pair} ready` : `Translator.create() ${pair}`}
            </button>
            {progress !== undefined && (
              <div className="flex flex-1 items-center gap-3">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                  <div className="h-full bg-indigo-600 transition-all" style={{ width: `${progress * 100}%` }} />
                </div>
                <span className="w-14 text-right font-mono text-sm">{Math.round(progress * 100)}%</span>
              </div>
            )}
          </div>
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={4}
          className="rounded-xl border border-zinc-300 bg-transparent p-3 text-sm dark:border-zinc-700"
        />

        <div className="flex flex-wrap items-center gap-3">
          <button className={button} onClick={() => translate(false)} disabled={busy || !ready || !text.trim()}>
            translate()
          </button>
          <button className={button} onClick={() => translate(true)} disabled={busy || !ready || !text.trim()}>
            translateStreaming()
          </button>
          {ms !== undefined && <span className="text-sm text-zinc-500">{ms} ms</span>}
          {!ready && translator && <span className="text-sm text-amber-600">The pair changed: create a new translator</span>}
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}
        {output && <p className={`${box} whitespace-pre-wrap text-sm`}>{output}</p>}
      </section>
    </main>
  );
}
