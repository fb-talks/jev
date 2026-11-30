import { CodePanel, type Snippet } from "@/app/_components/code";
import Demo from "./demo";

// Slides 06a and 06b: the Translator API. A server component: Shiki highlights the code, the demo is in demo.tsx.
export default function Page() {
  return <Demo code={<CodePanel snippets={snippets} />} />;
}

const snippets: Snippet[] = [
  {
    title: "A language pair: check, create, translate",
    code: `const pair = { sourceLanguage: 'en', targetLanguage: 'it' };

await Translator.availability(pair); // "downloadable" until a site creates it

const translator = await Translator.create({
  ...pair,
  monitor(m) {
    m.addEventListener('downloadprogress', (e) => (progress.value = e.loaded));
  },
});

const italian = await translator.translate(text);`,
  },
  {
    title: "Longer texts: as it is written",
    code: `for await (const chunk of translator.translateStreaming(longText)) {
  output.append(chunk);
}`,
  },
];
