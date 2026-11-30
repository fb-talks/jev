import { CodePanel, type Snippet } from "@/app/_components/code";
import Demo from "./demo";

// Slide 08c: image input. A server component: Shiki highlights the code, the demo is in demo.tsx.
export default function Page() {
  return <Demo code={<CodePanel snippets={snippets} />} />;
}

const snippets: Snippet[] = [
  {
    title: "Text and an image in the same message",
    code: `const session = await LanguageModel.create({
  expectedInputs: [{ type: 'text', languages: ['en'] }, { type: 'image' }],
  expectedOutputs: [{ type: 'text', languages: ['en'] }],
});

const stream = session.promptStreaming([{
  role: 'user',
  content: [
    { type: 'text', value: question },
    { type: 'image', value: imageElement }, // <img>, canvas, Blob, ImageBitmap…
  ],
}]);`,
  },
];
