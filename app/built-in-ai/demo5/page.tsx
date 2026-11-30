import { CodePanel, type Snippet } from "@/app/_components/code";
import Demo from "./demo";

// Slide 05d: summarize() and summarizeStreaming(). A server component: Shiki highlights the code, the demo is in demo.tsx.
export default function Page() {
  return <Demo code={<CodePanel snippets={snippets} />} />;
}

const snippets: Snippet[] = [
  {
    title: "All at once",
    code: `const summary = await summarizer.summarize(longText, {
  context: 'For a tech-savvy audience.',
});`,
  },
  {
    title: "As it is written",
    code: `const stream = summarizer.summarizeStreaming(longText, {
  context: 'For junior developers.',
});

for await (const chunk of stream) {
  output.append(chunk);
}`,
  },
];
