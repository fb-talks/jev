import { CodePanel, type Snippet } from "@/app/_components/code";
import Demo from "./demo";

// Slide 08a: the Rewriter API. A server component: Shiki highlights the code, the demo is in demo.tsx.
export default function Page() {
  return <Demo code={<CodePanel snippets={snippets} />} />;
}

const snippets: Snippet[] = [
  {
    title: "Is it there? Check before you use it",
    code: `// developer trial: without chrome://flags/#rewriter-api (or the origin trial) it is not there
if (!('Rewriter' in self)) {
  showMessage('Enable chrome://flags/#rewriter-api and relaunch Chrome');
} else {
  const availability = await Rewriter.availability({ expectedInputLanguages: ['en'], outputLanguage: 'en' });
  // "unavailable" | "downloadable" | "downloading" | "available"
  if (availability !== 'unavailable') {
    const rewriter = await Rewriter.create({ /* options */ }); // on a click: it may download the model
  }
}`,
  },
  {
    title: "The same text, revised",
    code: `// the two fields of the page
const message = "hey, the app keeps crashing when i upload pics. fix it asap pls!!";
const context = 'A message to a software vendor support team.';

// the three selects: fixed at create()
const rewriter = await Rewriter.create({
  tone: 'more-formal',  // more-formal | as-is | more-casual
  length: 'as-is',      // shorter | as-is | longer
  format: 'plain-text', // as-is | markdown | plain-text
});

// message = the text to rewrite, context = what it is for
for await (const chunk of rewriter.rewriteStreaming(message, { context })) {
  output.append(chunk);
}`,
  },
];
