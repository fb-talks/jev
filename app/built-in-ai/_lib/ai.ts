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
