"use client";

import { useRef, useState } from "react";
import { getLanguageModel, readStream, samplingModes, textIO, type LanguageModelSession, type SamplingMode } from "../_lib/ai";
import { DemoHeader, NotSupported, box, button, errorText } from "../_lib/ui";

type Message = { role: "user" | "assistant"; text: string; ms?: number };

const presets = [
  "You are a friendly assistant for a web development course. Answer in at most three sentences.",
  "You are a pirate. Answer every question like a pirate, in two sentences.",
  "You only answer with a single emoji.",
];

// One session for the whole chat: the session keeps the history, so every answer knows the previous messages.
// Changing the system prompt or the sampling mode needs a new session (they are set at create()).
export default function Demo({ code }: { code: React.ReactNode }) {
  const [supported] = useState(() => typeof self === "undefined" || Boolean(getLanguageModel()));
  const [system, setSystem] = useState(presets[0]);
  const [mode, setMode] = useState<SamplingMode>("balanced");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("What is the Prompt API, in one sentence?");
  const [usage, setUsage] = useState<{ used: number; window: number }>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const session = useRef<LanguageModelSession | null>(null);

  function reset() {
    session.current?.destroy();
    session.current = null;
    setMessages([]);
    setUsage(undefined);
  }

  async function send() {
    const LM = getLanguageModel();
    if (!LM || !input.trim()) return;
    setBusy(true);
    setError("");
    const question = input;
    setInput("");
    setMessages((m) => [...m, { role: "user", text: question }, { role: "assistant", text: "" }]);
    try {
      session.current ??= await LM.create({ ...textIO, samplingMode: mode, initialPrompts: [{ role: "system", content: system }] });
      const s = session.current;
      const t0 = performance.now();
      await readStream(s.promptStreaming(question), (text) =>
        setMessages((m) => [...m.slice(0, -1), { role: "assistant", text }]),
      );
      const ms = Math.round(performance.now() - t0);
      setMessages((m) => [...m.slice(0, -1), { ...m[m.length - 1], ms }]);
      setUsage({ used: s.contextUsage, window: s.contextWindow });
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  }

  const select = "rounded-lg border border-zinc-300 bg-transparent p-2 text-sm dark:border-zinc-700";

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-10">
      <DemoHeader
        title="Demo 13 · A chat with Gemini Nano"
        text="One session, many messages: the session remembers the conversation. The system prompt and the sampling mode are fixed at create(): change them and a new session starts."
      />

      {code}

      {!supported && <NotSupported api="LanguageModel" />}

      <section className="flex flex-col gap-4">
        <div className={`${box} flex flex-col gap-3`}>
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-mono text-zinc-500">initialPrompts · system</span>
            <textarea value={system} onChange={(e) => { setSystem(e.target.value); reset(); }} rows={2} className={select} />
          </label>
          <div className="flex flex-wrap gap-2">
            {presets.map((p) => (
              <button key={p} onClick={() => { setSystem(p); reset(); }} className="rounded-full border border-zinc-300 px-3 py-1 text-xs hover:border-indigo-500 dark:border-zinc-700">
                {p.slice(0, 40)}…
              </button>
            ))}
          </div>
          <label className="flex items-center gap-3 text-sm">
            <span className="font-mono text-zinc-500">samplingMode</span>
            <select value={mode} onChange={(e) => { setMode(e.target.value as SamplingMode); reset(); }} className={select}>
              {samplingModes.map((m) => <option key={m}>{m}</option>)}
            </select>
          </label>
        </div>

        <ol className="flex flex-col gap-2">
          {messages.map((m, i) => (
            <li key={i} className={`max-w-[85%] rounded-xl px-4 py-2 text-sm ${m.role === "user" ? "self-end bg-indigo-600 text-white" : "self-start border border-zinc-200 dark:border-zinc-800"}`}>
              <span className="whitespace-pre-wrap">{m.text || "…"}</span>
              {m.ms !== undefined && <span className="ml-2 text-xs text-zinc-500">{m.ms} ms</span>}
            </li>
          ))}
        </ol>

        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <input value={input} onChange={(e) => setInput(e.target.value)} disabled={busy} className={`${select} flex-1`} placeholder="Ask something…" />
          <button className={button} disabled={busy || !supported || !input.trim()}>{busy ? "…" : "Send"}</button>
          <button type="button" className={`${button} bg-zinc-600 hover:bg-zinc-500`} onClick={reset} disabled={busy}>New session</button>
        </form>

        {error && <p className="text-sm text-red-600">{error}</p>}

        {usage && (
          <div className="flex items-center gap-3 text-sm">
            <span className="font-mono text-zinc-500">contextUsage / contextWindow</span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div className="h-full bg-pink-500" style={{ width: `${(usage.used / usage.window) * 100}%` }} />
            </div>
            <span className="font-mono">{usage.used.toLocaleString("en")} / {usage.window.toLocaleString("en")}</span>
          </div>
        )}
      </section>
    </main>
  );
}
