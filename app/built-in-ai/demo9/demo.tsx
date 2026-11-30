"use client";

import { useRef, useState } from "react";
import { getLanguageDetector, getTranslator, languageName, translatorLanguages, type LanguageDetector, type Translator } from "../_lib/ai";
import { DemoHeader, box, button, errorText } from "../_lib/ui";

// A support inbox in many languages (written for the demo)
const messages = [
  "Hello, I was charged twice for the same order. Can you refund one of the payments?",
  "Bonjour, je n'arrive pas à me connecter à mon compte depuis ce matin.",
  "Hallo, wann wird meine Bestellung geliefert? Ich warte seit einer Woche.",
  "Hola, ¿puedo cambiar la dirección de envío después de pagar?",
  "こんにちは、注文をキャンセルしたいのですが、どうすればいいですか？",
  "Olá, o produto chegou com defeito. Como faço para devolver?",
  "Thanks",
];

// runs fn and measures it, in ms
async function timed<T>(fn: () => Promise<T>) {
  const t0 = performance.now();
  const value = await fn();
  return { value, ms: Math.round(performance.now() - t0) };
}

type Row = { text: string; lang?: string; confidence?: number; italian?: string; note?: string; needsClick?: boolean; ms?: number };

// Every message: the detector says which language it is, then a translator from that language to Italian.
// A click lets downloads start only for a few seconds (transient user activation), so the steps are:
// 1. detect every message (fast), 2. create all the translators needed at once, while the click still counts,
// 3. translate. A language pack refused anyway gets its own Download button: a new click, a new activation.
export default function Demo({ code }: { code: React.ReactNode }) {
  const [rows, setRows] = useState<Row[]>(messages.map((text) => ({ text })));
  const [threshold, setThreshold] = useState(0.7);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const detector = useRef<LanguageDetector | null>(null);
  const translators = useRef(new Map<string, Translator>());

  const patch = (i: number, p: Partial<Row>) => setRows((all) => all.map((r, j) => (j === i ? { ...r, ...p } : r)));

  async function translateRow(i: number, lang: string) {
    const translator = translators.current.get(lang);
    if (!translator) return;
    const { value, ms } = await timed(() => translator.translate(messages[i]));
    patch(i, { italian: value, note: "", needsClick: false, ms });
  }

  // creates the translator lang → it: "ok", "click" if Chrome wants a (new) user gesture to download its
  // language pack, or the error message (one language failing doesn't stop the others)
  async function createTranslator(lang: string): Promise<"ok" | "click" | string> {
    if (translators.current.has(lang)) return "ok";
    try {
      translators.current.set(lang, await getTranslator()!.create({ sourceLanguage: lang, targetLanguage: "it" }));
      return "ok";
    } catch (e) {
      return e instanceof DOMException && e.name === "NotAllowedError" ? "click" : errorText(e);
    }
  }

  async function run() {
    const D = getLanguageDetector();
    if (!D || !getTranslator()) return setError("The Language Detector or the Translator API is not in this browser.");
    setBusy(true);
    setError("");
    setRows(messages.map((text) => ({ text })));
    try {
      // 1 · detect every message
      detector.current ??= await D.create();
      const detected = await Promise.all(messages.map((m) => detector.current!.detect(m).then((r) => r[0])));
      const toTranslate: [number, string][] = [];
      detected.forEach((top, i) => {
        const row: Partial<Row> = { lang: top.detectedLanguage, confidence: top.confidence };
        if (top.confidence < threshold) row.note = "unknown: below the threshold, not translated";
        else if (top.detectedLanguage === "it") Object.assign(row, { italian: messages[i], note: "already Italian" });
        else if (!translatorLanguages.includes(top.detectedLanguage)) row.note = "no translator for this language";
        else {
          row.note = "creating the translator…";
          toTranslate.push([i, top.detectedLanguage]);
        }
        patch(i, row);
      });

      // 2 · all the translators start at once, while the click still counts as user activation;
      // 3 · each language translates its messages as soon as its translator is ready (a pack already on the
      //     device is instant, a new one waits for its download); a refused language pack waits for its own click
      const langs = [...new Set(toTranslate.map(([, l]) => l))];
      await Promise.all(
        langs.map(async (lang) => {
          const result = await createTranslator(lang);
          for (const [i, l] of toTranslate) {
            if (l !== lang) continue;
            if (result === "ok") await translateRow(i, lang);
            else if (result === "click") patch(i, { note: `the ${languageName(lang)} language pack needs a click`, needsClick: true });
            else patch(i, { note: result, needsClick: true });
          }
        }),
      );
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  }

  // the Download button of a row: this click is a fresh user activation
  async function download(lang: string) {
    setError("");
    try {
      const result = await createTranslator(lang);
      if (result !== "ok") return setError(result === "click" ? "Chrome refused the download again." : result);
      const rowsOfLang = rows.map((r, i) => [i, r] as const).filter(([, r]) => r.needsClick && r.lang === lang);
      for (const [i] of rowsOfLang) await translateRow(i, lang);
    } catch (e) {
      setError(errorText(e));
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-10">
      <DemoHeader
        title="Demo 9 · Detect, then translate"
        text="A support inbox in many languages, translated into Italian on the device. The detected language becomes the sourceLanguage of the translator."
      />

      {code}

      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <button className={button} onClick={run} disabled={busy}>
            {busy ? "Working…" : "Detect and translate all"}
          </button>
          <label className="flex items-center gap-3 text-sm">
            <span className="text-zinc-500">Threshold</span>
            <input type="range" min={0} max={1} step={0.05} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} disabled={busy} />
            <span className="font-mono">{threshold.toFixed(2)}</span>
          </label>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <ol className="flex flex-col gap-2">
          {rows.map((r, i) => (
            <li key={i} className={`${box} grid gap-2 md:grid-cols-[1fr_9rem_1fr] md:items-center`}>
              <span className="text-sm">{r.text}</span>
              <span className="font-mono text-xs text-zinc-500">
                {r.lang ? `${languageName(r.lang)} · ${r.confidence?.toFixed(2)}` : ""}
              </span>
              <span className="flex flex-wrap items-center gap-2 text-sm">
                {r.italian && <strong>{r.italian}</strong>}
                {r.note && <span className="text-amber-600">{r.note}</span>}
                {r.needsClick && r.lang && (
                  <button className={`${button} px-3 py-1 text-xs`} onClick={() => download(r.lang!)}>
                    Download {r.lang}→it
                  </button>
                )}
                {r.ms !== undefined && <span className="text-xs text-zinc-500">{r.ms} ms</span>}
              </span>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
