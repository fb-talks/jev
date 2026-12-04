// The demos of the Built-in AI in Chrome talk, in talk order: /built-in-ai lists them, the arrows on each demo walk through them.
// Each one shows a slide of the deck (docs/built-in-ai-chrome/slides/) working for real.
export const groups = [
  {
    title: "Get started",
    demos: [
      { href: "/built-in-ai/demo1", title: "Demo 1 · Is the model ready?", text: "availability() for the Summarizer and the Prompt API: unavailable, downloadable, downloading or available. Slide 03a." },
      { href: "/built-in-ai/demo2", title: "Demo 2 · User activation", text: "navigator.userActivation.isActive, live, and create() on a click, with the download progress. Slide 03b." },
    ],
  },
  {
    title: "Summarizer API",
    demos: [
      { href: "/built-in-ai/demo3", title: "Demo 3 · Check, download, create", text: "The three steps one after the other, with the download progress, then a first summary. Slide 05a." },
      { href: "/built-in-ai/demo4", title: "Demo 4 · The options of create()", text: "type, length, format, preference and sharedContext on the same text. Slides 05b and 05c." },
      { href: "/built-in-ai/demo5", title: "Demo 5 · summarize() vs summarizeStreaming()", text: "The same summary all at once or as it is written: time to the first words and to the end. Slide 05d." },
      { href: "/built-in-ai/demo6", title: "Demo 6 · Languages", text: "expectedInputLanguages and outputLanguage: availability() for each combination, Italian included (not supported). Slide 05e." },
    ],
  },
  {
    title: "Translator and Language Detector",
    demos: [
      { href: "/built-in-ai/demo7", title: "Demo 7 · Translator", text: "Pick a language pair: availability(), the language pack download, translate() and translateStreaming(). Slides 06a and 06b." },
      { href: "/built-in-ai/demo8", title: "Demo 8 · Language Detector", text: "Type a text and see the ranked list of languages with their confidence; short texts are less sure. Slide 07a." },
      { href: "/built-in-ai/demo9", title: "Demo 9 · Detect, then translate", text: "Messages in any language, detected and translated into Italian, with a confidence threshold. Slide 07b." },
    ],
  },
  {
    title: "Writer, Rewriter, Proofreader",
    demos: [
      { href: "/built-in-ai/demo10", title: "Demo 10 · Writer", text: "A writing task and a context: tone, format and length, written as you watch. Slide 08." },
      { href: "/built-in-ai/demo11", title: "Demo 11 · Rewriter", text: "A rude support message, rewritten: more formal, more casual, shorter, longer. Slide 08a." },
      { href: "/built-in-ai/demo12", title: "Demo 12 · Proofreader", text: "Grammar and spelling errors highlighted in the text, and the corrected version. Slide 09a." },
    ],
  },
  {
    title: "Prompt API",
    demos: [
      { href: "/built-in-ai/demo13", title: "Demo 13 · A chat with Gemini Nano", text: "A session with a system prompt and a samplingMode, answers as they are written, and the context window filling up. Slides 10a and 10d." },
      { href: "/built-in-ai/demo14", title: "Demo 14 · Structured output", text: "Customer reviews classified into JSON with a schema: valid JSON every time, ready for your code. Slide 10b." },
      { href: "/built-in-ai/demo15", title: "Demo 15 · Ask about an image", text: "A photo and a question: the Prompt API with image input. Slide 10c." },
    ],
  },
  {
    title: "Decisions API",
    demos: [
      { href: "/built-in-ai/demo16", title: "Demo 16 · Decisions API", text: "A support message, three questions, one pass: a label from your options with its probabilities, no text generated. Dev trial. Slides 11 and 11b." },
    ],
  },
];

// all the demos in a row, with the title of their section
export const allDemos = groups.flatMap((g) => g.demos.map((d) => ({ ...d, section: g.title })));
