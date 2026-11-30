import { CodePanel, type Snippet } from "@/app/_components/code";
import Demo from "./demo";

// Slide 03a: availability() and its four values. A server component: Shiki highlights the code, the demo is in demo.tsx.
export default function Page() {
  return <Demo code={<CodePanel snippets={snippets} />} />;
}

const snippets: Snippet[] = [
  {
    title: "Summarizer: is the model ready?",
    code: `if ('Summarizer' in self) {
  const state = await Summarizer.availability();
  // "unavailable" | "downloadable" | "downloading" | "available"
}`,
  },
  {
    title: "Prompt API: some APIs want the options you will use",
    code: `const state = await LanguageModel.availability({
  expectedInputs: [
    { type: "text", languages: ["en", "ja"] },
    { type: "image" },
  ],
  expectedOutputs: [{ type: "text", languages: ["en"] }],
});`,
  },
];
