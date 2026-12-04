// The built-in AI APIs of Chrome used by the demos, typed by hand: only the parts the demos call.
// (The full typings are in the @types/dom-chromium-ai package.) The APIs live on the global object,
// so the getters return undefined in browsers without them, and on the server.

export type Availability = "unavailable" | "downloadable" | "downloading" | "available";
export const availabilities: Availability[] = ["unavailable", "downloadable", "downloading", "available"];

// The object passed to monitor(): it fires "downloadprogress" with e.loaded from 0 to 1
export type DownloadMonitor = EventTarget;
export type DownloadProgressEvent = Event & { loaded: number };

export interface SummarizerOptions {
  sharedContext?: string;
  type?: "key-points" | "tldr" | "teaser" | "headline";
  format?: "markdown" | "plain-text";
  length?: "short" | "medium" | "long";
  preference?: "auto" | "speed" | "capability";
  expectedInputLanguages?: string[];
  outputLanguage?: string;
  expectedContextLanguages?: string[];
  monitor?: (m: DownloadMonitor) => void;
}

export interface Summarizer {
  summarize(input: string, options?: { context?: string }): Promise<string>;
  summarizeStreaming(input: string, options?: { context?: string }): ReadableStream<string>;
  destroy?(): void;
}

interface SummarizerConstructor {
  availability(options?: SummarizerOptions): Promise<Availability>;
  create(options?: SummarizerOptions): Promise<Summarizer>;
}

type ModelIO = {
  expectedInputs?: { type: "text" | "image" | "audio"; languages?: string[] }[];
  expectedOutputs?: { type: "text"; languages?: string[] }[];
};

// ---------- Prompt API ----------

export type SamplingMode = "most-predictable" | "predictable" | "slightly-predictable" | "balanced" | "slightly-creative" | "creative" | "most-creative";
export const samplingModes: SamplingMode[] = ["most-predictable", "predictable", "slightly-predictable", "balanced", "slightly-creative", "creative", "most-creative"];

export type PromptContent = { type: "text" | "image" | "audio"; value: unknown };
export type PromptMessage = { role: "system" | "user" | "assistant"; content: string | PromptContent[]; prefix?: boolean };
type PromptOptions = { responseConstraint?: object; omitResponseConstraintInput?: boolean; signal?: AbortSignal };

export interface LanguageModelSession extends EventTarget {
  prompt(input: string | PromptMessage[], options?: PromptOptions): Promise<string>;
  promptStreaming(input: string | PromptMessage[], options?: PromptOptions): ReadableStream<string>;
  append(messages: PromptMessage[]): Promise<void>;
  clone(options?: { signal?: AbortSignal }): Promise<LanguageModelSession>;
  destroy(): void;
  readonly contextUsage: number;
  readonly contextWindow: number;
}

interface LanguageModelConstructor {
  availability(options?: ModelIO): Promise<Availability>;
  create(options?: ModelIO & { initialPrompts?: PromptMessage[]; samplingMode?: SamplingMode; signal?: AbortSignal; monitor?: (m: DownloadMonitor) => void }): Promise<LanguageModelSession>;
}

// Text in English, for the Prompt API demos
export const textIO: ModelIO = { expectedInputs: [{ type: "text", languages: ["en"] }], expectedOutputs: [{ type: "text", languages: ["en"] }] };

const global = () => (typeof self === "undefined" ? undefined : (self as unknown as Record<string, unknown>));

export const getSummarizer = () => global()?.Summarizer as SummarizerConstructor | undefined;
export const getLanguageModel = () => global()?.LanguageModel as LanguageModelConstructor | undefined;

// The languages of the demo texts: declaring them up front lets Chrome refuse what it can't do
export const english = { expectedInputLanguages: ["en"], outputLanguage: "en" } satisfies SummarizerOptions;

// The text every demo summarizes (written for the demos, in English: one of the supported languages)
export const sampleText = `Built-in AI brings machine learning models into the browser itself. Instead of sending text to a server, a web page asks the browser to do the work: Chrome downloads a model once, keeps it updated, and runs it on the device's GPU, NPU or CPU.

This changes the trade-offs of adding AI to a web app. Sensitive text, like a private message or a medical note, can be processed without leaving the device. There is no round trip to a server, so short tasks can feel instant. The app keeps working offline, and the developer does not pay for every request, because the user's hardware does the inference.

There are limits too. The models are small compared to the ones running in data centers, so they handle focused tasks better than open-ended reasoning. They need a desktop computer with enough storage and memory, and the first download is large. That is why Chrome exposes task APIs, such as the Summarizer, the Translator and the Writer, each built around one job and tuned for it.

For many features, a hybrid approach works best: use the on-device model when it is available, and fall back to a server model when it is not.`;

// ---------- Translator and Language Detector (expert models, Chrome desktop) ----------

export interface Translator {
  translate(input: string): Promise<string>;
  translateStreaming(input: string): ReadableStream<string>;
  destroy?(): void;
}

interface TranslatorConstructor {
  availability(options: { sourceLanguage: string; targetLanguage: string }): Promise<Availability>;
  create(options: { sourceLanguage: string; targetLanguage: string; monitor?: (m: DownloadMonitor) => void }): Promise<Translator>;
}

export type Detection = { detectedLanguage: string; confidence: number };

export interface LanguageDetector {
  detect(input: string): Promise<Detection[]>;
  destroy?(): void;
}

interface LanguageDetectorConstructor {
  availability(): Promise<Availability>;
  create(options?: { monitor?: (m: DownloadMonitor) => void }): Promise<LanguageDetector>;
}

export const getTranslator = () => global()?.Translator as TranslatorConstructor | undefined;
export const getLanguageDetector = () => global()?.LanguageDetector as LanguageDetectorConstructor | undefined;

// The languages the Translator page lists for Chrome (subject to change): BCP 47 codes
export const translatorLanguages = ["ar", "bg", "bn", "cs", "da", "de", "el", "en", "es", "fi", "fr", "he", "hi", "hr", "hu", "id", "it", "ja", "kn", "ko", "lt", "mr", "nl", "no", "pl", "pt", "ro", "ru", "sk", "sl", "sv", "ta", "te", "th", "tr", "uk", "vi", "zh", "zh-Hant"];

// The name of a language code, in English, from the browser (Intl): "it" → "Italian"
export const languageName = (code: string) => {
  try {
    return new Intl.DisplayNames(["en"], { type: "language" }).of(code) ?? code;
  } catch {
    return code;
  }
};

// Reads a streaming answer (summarizeStreaming, translateStreaming) and calls onText with the text so far.
// Each chunk is the new text; if a Chrome build sends the whole text so far instead, it is taken as is.
export async function readStream(stream: ReadableStream<string>, onText: (text: string) => void) {
  let text = "";
  for await (const chunk of stream as unknown as AsyncIterable<string>) {
    text = text && chunk.startsWith(text) ? chunk : text + chunk;
    onText(text);
  }
  return text;
}

// ---------- Writer, Rewriter, Proofreader ----------

type Languages = { expectedInputLanguages?: string[]; expectedContextLanguages?: string[]; outputLanguage?: string };
type Common = Languages & { sharedContext?: string; monitor?: (m: DownloadMonitor) => void; signal?: AbortSignal };

export type WriterOptions = Common & { tone?: "formal" | "neutral" | "casual"; format?: "markdown" | "plain-text"; length?: "short" | "medium" | "long" };
export interface Writer {
  write(task: string, options?: { context?: string; signal?: AbortSignal }): Promise<string>;
  writeStreaming(task: string, options?: { context?: string; signal?: AbortSignal }): ReadableStream<string>;
  destroy(): void;
}

export type RewriterOptions = Common & { tone?: "more-formal" | "as-is" | "more-casual"; format?: "as-is" | "markdown" | "plain-text"; length?: "shorter" | "as-is" | "longer" };
export interface Rewriter {
  rewrite(input: string, options?: { context?: string; signal?: AbortSignal }): Promise<string>;
  rewriteStreaming(input: string, options?: { context?: string; signal?: AbortSignal }): ReadableStream<string>;
  destroy(): void;
}

// The page names correctedInput and corrections (with startIndex and endIndex); the other fields may be there or not
export type Correction = { startIndex: number; endIndex: number; correction?: string; type?: string; explanation?: string };
export type ProofreadResult = { correctedInput: string; corrections: Correction[] };
export interface Proofreader {
  proofread(input: string): Promise<ProofreadResult>;
  destroy?(): void;
}

interface WritingConstructor<O, T> {
  availability(options?: O): Promise<Availability>;
  create(options?: O): Promise<T>;
}

export const getWriter = () => global()?.Writer as WritingConstructor<WriterOptions, Writer> | undefined;
export const getRewriter = () => global()?.Rewriter as WritingConstructor<RewriterOptions, Rewriter> | undefined;
export const getProofreader = () => global()?.Proofreader as WritingConstructor<{ expectedInputLanguages?: string[]; monitor?: (m: DownloadMonitor) => void }, Proofreader> | undefined;

// English in, context and output: the languages of the writing demos
export const englishWriting = { expectedInputLanguages: ["en"], expectedContextLanguages: ["en"], outputLanguage: "en" };

// ---------- Decisions API (window.DecisionModel): an explainer of the Chrome Built-in AI team, in Dev Trial ----------
// Not in the Chrome docs yet: github.com/explainers-by-googlers/decisions-api and web-ai.studio/docs/decisions.
// chrome://flags/#decisions-api turns it on; the Web AI Studio extension adds it to every page (a polyfill).

export type DecisionQuestion =
  | { id: string; type: "boolean"; prompt: string }
  | { id: string; type: "choice" | "score"; prompt: string; options: { label: string; description?: string }[] };

export type DecisionSchema = {
  expectedInputs?: { type: "text"; languages?: string[] }[];
  questions: DecisionQuestion[];
};

// One answer per question. The explainer and the web-ai.studio docs differ on two details, so both are allowed:
// probabilities as an object { label: p } or a list [{ label, probability }], and score or expectedScore.
export type Decision = {
  id: string;
  label: string;
  confidence: number;
  probability?: number;
  score?: number;
  expectedScore?: number;
  probabilities?: Record<string, number> | { label: string; probability: number }[];
};

export interface DecisionModel {
  decide(input: string, options?: { signal?: AbortSignal }): Promise<Record<string, Decision>>;
  destroy(): void;
}

interface DecisionModelConstructor {
  availability(schema?: DecisionSchema): Promise<Availability>;
  create(schema: DecisionSchema & { signal?: AbortSignal; monitor?: (m: DownloadMonitor) => void }): Promise<DecisionModel>;
}

export const getDecisionModel = () => global()?.DecisionModel as DecisionModelConstructor | undefined;

// The probabilities of a decision as [label, p] pairs, most likely first, whatever their shape
export const decisionProbabilities = (d: Decision): [string, number][] => {
  const p = d.probabilities;
  const pairs: [string, number][] = Array.isArray(p) ? p.map((x) => [x.label, x.probability]) : Object.entries(p ?? {});
  return pairs.sort((a, b) => b[1] - a[1]);
};
