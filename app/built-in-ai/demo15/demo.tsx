"use client";

import { useRef, useState } from "react";
import { getLanguageModel, readStream } from "../_lib/ai";
import { DemoHeader, box, button, errorText } from "../_lib/ui";

// The photos of the project (public/samples), or one of yours
const samples = ["/samples/dog.jpg", "/samples/pug.jpg", "/samples/cars.jpg", "/samples/objects.jpg"];
const questions = ["Describe this photo in one sentence.", "What breed is this dog?", "How many cars are there, and what colors?", "List the objects you see."];

// A photo and a question: the image goes in the message as { type: 'image', value: <img> }.
export default function Demo({ code }: { code: React.ReactNode }) {
  const [src, setSrc] = useState(samples[0]);
  const [question, setQuestion] = useState(questions[0]);
  const [answer, setAnswer] = useState("");
  const [ms, setMs] = useState<number>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const img = useRef<HTMLImageElement>(null);

  async function ask() {
    const LM = getLanguageModel();
    if (!LM || !img.current) return setError("The Prompt API is not in this browser.");
    setBusy(true);
    setError("");
    setAnswer("");
    setMs(undefined);
    try {
      await img.current.decode();
      const session = await LM.create({
        expectedInputs: [{ type: "text", languages: ["en"] }, { type: "image" }],
        expectedOutputs: [{ type: "text", languages: ["en"] }],
      });
      const t0 = performance.now();
      await readStream(
        session.promptStreaming([{ role: "user", content: [{ type: "text", value: question }, { type: "image", value: img.current }] }]),
        setAnswer,
      );
      setMs(Math.round(performance.now() - t0));
      session.destroy();
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-10">
      <DemoHeader title="Demo 15 · Ask about an image" text="Pick a photo (or upload one) and ask a question: the image never leaves the device." />

      {code}

      <section className="grid gap-4 md:grid-cols-[1fr_1fr]">
        <div className="flex flex-col gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element -- the <img> element itself is what the Prompt API reads */}
          <img ref={img} src={src} alt="The photo sent to the model" className="max-h-80 w-full rounded-xl object-contain" crossOrigin="anonymous" />
          <div className="flex flex-wrap gap-2">
            {samples.map((s) => (
              // eslint-disable-next-line @next/next/no-img-element -- small thumbnails of the sample photos
              <img key={s} src={s} alt="" onClick={() => setSrc(s)} className={`h-14 w-14 cursor-pointer rounded-lg object-cover ${s === src ? "ring-2 ring-indigo-500" : ""}`} />
            ))}
            <label className="flex h-14 cursor-pointer items-center rounded-lg border border-dashed border-zinc-400 px-3 text-xs">
              Upload…
              <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && setSrc(URL.createObjectURL(e.target.files[0]))} />
            </label>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-2">
            {questions.map((q) => (
              <button key={q} onClick={() => setQuestion(q)} className="rounded-full border border-zinc-300 px-3 py-1 text-xs hover:border-indigo-500 dark:border-zinc-700">
                {q}
              </button>
            ))}
          </div>
          <textarea value={question} onChange={(e) => setQuestion(e.target.value)} rows={2} className="rounded-lg border border-zinc-300 bg-transparent p-2 text-sm dark:border-zinc-700" />
          <button className={`${button} self-start`} onClick={ask} disabled={busy || !question.trim()}>
            {busy ? "Looking…" : "Ask"}
          </button>
          {error && <p className="text-sm text-red-600">{error}</p>}
          {(answer || busy) && (
            <p className={`${box} whitespace-pre-wrap text-sm`}>
              {answer || "…"}
              {ms !== undefined && <span className="ml-2 text-xs text-zinc-500">{ms} ms</span>}
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
