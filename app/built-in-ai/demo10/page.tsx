import { CodePanel, type Snippet } from "@/app/_components/code";
import Demo from "./demo";

// Slide 08: the Writer API. A server component: Shiki highlights the code, the demo is in demo.tsx.
export default function Page() {
  return <Demo code={<CodePanel snippets={snippets} />} />;
}

const snippets: Snippet[] = [
  {
    title: "A writer for a tone, a format and a length",
    code: `const writer = await Writer.create({
  tone: 'formal',        // formal | neutral | casual
  format: 'plain-text',  // markdown | plain-text
  length: 'short',       // short | medium | long
  sharedContext: 'Emails written by the customers of an online shop.',
});

for await (const chunk of writer.writeStreaming(task, { context })) {
  output.append(chunk);
}`,
  },
];
