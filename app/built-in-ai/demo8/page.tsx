import { CodePanel, type Snippet } from "@/app/_components/code";
import Demo from "./demo";

// Slide 07a: the Language Detector API. A server component: Shiki highlights the code, the demo is in demo.tsx.
export default function Page() {
  return <Demo code={<CodePanel snippets={snippets} />} />;
}

const snippets: Snippet[] = [
  {
    title: "A ranked list of languages",
    code: `const detector = await LanguageDetector.create();

const results = await detector.detect('Hallo und herzlich willkommen!');

for (const result of results) {
  // ranked: most likely first
  console.log(result.detectedLanguage, result.confidence);
}
// de 0.9993835687637329
// en 0.00038279531872831285`,
  },
];
