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

interface LanguageModelConstructor {
  availability(options?: {
    expectedInputs?: { type: "text" | "image" | "audio"; languages?: string[] }[];
    expectedOutputs?: { type: "text"; languages?: string[] }[];
  }): Promise<Availability>;
}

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
