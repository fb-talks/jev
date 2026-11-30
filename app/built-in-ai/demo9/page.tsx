import { CodePanel, type Snippet } from "@/app/_components/code";
import Demo from "./demo";

// Slide 07b: Language Detector + Translator. A server component: Shiki highlights the code, the demo is in demo.tsx.
export default function Page() {
  return <Demo code={<CodePanel snippets={snippets} />} />;
}

const snippets: Snippet[] = [
  {
    title: "Detect, check, translate",
    code: `const detector = await LanguageDetector.create();
const [top] = await detector.detect(text);

if (top.confidence < 0.7) return 'unknown'; // your threshold

// one translator per source language, created once and reused
const translator = await Translator.create({
  sourceLanguage: top.detectedLanguage,
  targetLanguage: 'it',
});

const italian = await translator.translate(text);`,
  },
];
