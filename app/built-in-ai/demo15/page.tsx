import { CodePanel, type Snippet } from "@/app/_components/code";
import Demo from "./demo";

// Slide 10a: the Proofreader API. A server component: Shiki highlights the code, the demo is in demo.tsx.
export default function Page() {
  return <Demo code={<CodePanel snippets={snippets} />} />;
}

const snippets: Snippet[] = [
  {
    title: "Proofread, then highlight the errors",
    code: `const proofreader = await Proofreader.create({ expectedInputLanguages: ['en'] });

const { correctedInput, corrections } = await proofreader.proofread(input);

for (const c of corrections) {
  input.substring(c.startIndex, c.endIndex); // the wrong part: wrap it in a <span class="error">
}`,
  },
];
