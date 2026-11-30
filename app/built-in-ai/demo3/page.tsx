import { CodePanel, type Snippet } from "@/app/_components/code";
import Demo from "./demo";

// Slide 05a: check, download, create. A server component: Shiki highlights the code, the demo is in demo.tsx.
export default function Page() {
  return <Demo code={<CodePanel snippets={snippets} />} />;
}

const snippets: Snippet[] = [
  {
    title: "Check, download, create",
    code: `if ('Summarizer' in self) {
  const availability = await Summarizer.availability();
  if (availability === 'unavailable') return;

  // 'downloadable': start only after a user gesture (this runs on a click)
  const summarizer = await Summarizer.create({
    expectedInputLanguages: ['en'],
    outputLanguage: 'en',
    monitor(m) {
      m.addEventListener('downloadprogress', (e) => {
        console.log(\`Downloaded \${e.loaded * 100}%\`);
      });
    },
  });

  const summary = await summarizer.summarize(text);
}`,
  },
];
