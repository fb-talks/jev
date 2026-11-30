import { CodePanel, type Snippet } from "@/app/_components/code";
import Demo from "./demo";

// Slide 09a: the Proofreader API. A server component: Shiki highlights the code, the demo is in demo.tsx.
export default function Page() {
  return <Demo code={<CodePanel snippets={snippets} />} />;
}

const snippets: Snippet[] = [
  {
    title: "Is it there? Check before you use it",
    code: `// developer trial: without chrome://flags/#proofreader-api (or the origin trial) it is not there
if (!('Proofreader' in self)) {
  showMessage('Enable chrome://flags/#proofreader-api and relaunch Chrome');
} else {
  const availability = await Proofreader.availability({ expectedInputLanguages: ['en'] });
  // "unavailable" | "downloadable" | "downloading" | "available"
  if (availability !== 'unavailable') {
    const proofreader = await Proofreader.create({ expectedInputLanguages: ['en'] }); // on a click: it may download the model
  }
}`,
  },
  {
    title: "Proofread, then highlight the errors",
    code: `const proofreader = await Proofreader.create({ expectedInputLanguages: ['en'] });

const { correctedInput, corrections } = await proofreader.proofread(input);

for (const c of corrections) {
  input.substring(c.startIndex, c.endIndex); // the wrong part: wrap it in a <span class="error">
}`,
  },
];
