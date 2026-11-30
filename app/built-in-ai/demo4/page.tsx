import { CodePanel, type Snippet } from "@/app/_components/code";
import Demo from "./demo";

// Slides 05b and 05c: the options of create(). A server component: Shiki highlights the code, the demo is in demo.tsx.
export default function Page() {
  return <Demo code={<CodePanel snippets={snippets} />} />;
}

const snippets: Snippet[] = [
  {
    title: "The options are fixed at creation",
    code: `const summarizer = await Summarizer.create({
  sharedContext: 'This is a scientific article',
  type: 'key-points',  // tldr | teaser | headline
  format: 'markdown',  // plain-text
  length: 'short',     // medium | long
  preference: 'auto',  // speed | capability
});

// another option? a new summarizer
const summary = await summarizer.summarize(text);`,
  },
];
