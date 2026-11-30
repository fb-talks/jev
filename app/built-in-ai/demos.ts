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
];

// all the demos in a row, with the title of their section
export const allDemos = groups.flatMap((g) => g.demos.map((d) => ({ ...d, section: g.title })));
