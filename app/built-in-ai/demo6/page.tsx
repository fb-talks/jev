import { CodePanel, type Snippet } from "@/app/_components/code";
import Demo from "./demo";

// Slide 05e: the languages. A server component: Shiki highlights the code, the demo is in demo.tsx.
export default function Page() {
  return <Demo code={<CodePanel snippets={snippets} />} />;
}

const snippets: Snippet[] = [
  {
    title: "Declare the languages up front",
    code: `const options = {
  type: 'key-points',
  expectedInputLanguages: ['en', 'ja', 'es'],
  outputLanguage: 'es',
  expectedContextLanguages: ['en'],
};

// an unsupported combination is refused before anything runs
await Summarizer.availability(options); // "unavailable"?
const summarizer = await Summarizer.create(options);`,
  },
];
