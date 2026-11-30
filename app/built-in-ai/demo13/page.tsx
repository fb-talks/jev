import { CodePanel, type Snippet } from "@/app/_components/code";
import Demo from "./demo";

// Slides 10a and 10d: a Prompt API session. A server component: Shiki highlights the code, the demo is in demo.tsx.
export default function Page() {
  return <Demo code={<CodePanel snippets={snippets} />} />;
}

const snippets: Snippet[] = [
  {
    title: "A session with a system prompt",
    code: `const session = await LanguageModel.create({
  initialPrompts: [{ role: 'system', content: systemPrompt }],
  samplingMode: 'balanced', // most-predictable … most-creative
  expectedInputs: [{ type: 'text', languages: ['en'] }],
  expectedOutputs: [{ type: 'text', languages: ['en'] }],
});`,
  },
  {
    title: "Every message, streamed; the session remembers the chat",
    code: `for await (const chunk of session.promptStreaming(message)) {
  answer.append(chunk);
}

session.contextUsage;  // tokens used so far
session.contextWindow; // tokens available (9,216 on Chrome 158)`,
  },
];
