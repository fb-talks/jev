import { CodePanel, type Snippet } from "@/app/_components/code";
import Demo from "./demo";

// Slide 08: the Writer API. A server component: Shiki highlights the code, the demo is in demo.tsx.
export default function Page() {
  return <Demo code={<CodePanel snippets={snippets} />} />;
}

const snippets: Snippet[] = [
  {
    title: "Is it there? Check before you use it",
    code: `// developer trial: without chrome://flags/#writer-api (or the origin trial) it is not there
if (!('Writer' in self)) {
  showMessage('Enable chrome://flags/#writer-api and relaunch Chrome');
} else {
  const availability = await Writer.availability({ expectedInputLanguages: ['en'], outputLanguage: 'en' });
  // "unavailable" | "downloadable" | "downloading" | "available"
  if (availability !== 'unavailable') {
    const writer = await Writer.create({ /* options */ }); // on a click: it may download the model
  }
}`,
  },
  {
    title: "A writer for a tone, a format and a length",
    code: `// the two fields of the page
const task = 'An inquiry to my bank about how to enable wire transfers on my account.';
const context = "I'm a longstanding customer.";

// the three selects: fixed at create()
const writer = await Writer.create({
  tone: 'formal',        // formal | neutral | casual
  format: 'plain-text',  // markdown | plain-text
  length: 'short',       // short | medium | long
});

// task = what to write, context = the facts for this text
for await (const chunk of writer.writeStreaming(task, { context })) {
  output.append(chunk);
}`,
  },
];
