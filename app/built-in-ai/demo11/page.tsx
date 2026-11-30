import { CodePanel, type Snippet } from "@/app/_components/code";
import Demo from "./demo";

// Slide 08a: the Rewriter API. A server component: Shiki highlights the code, the demo is in demo.tsx.
export default function Page() {
  return <Demo code={<CodePanel snippets={snippets} />} />;
}

const snippets: Snippet[] = [
  {
    title: "The same text, revised",
    code: `const rewriter = await Rewriter.create({
  tone: 'more-formal',  // more-formal | as-is | more-casual
  length: 'as-is',      // shorter | as-is | longer
  format: 'plain-text', // as-is | markdown | plain-text
});

const polite = await rewriter.rewrite(message, {
  context: 'A message to a software vendor support team.',
});`,
  },
];
