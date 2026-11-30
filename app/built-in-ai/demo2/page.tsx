import { CodePanel, type Snippet } from "@/app/_components/code";
import Demo from "./demo";

// Slide 03b: user activation before create(). A server component: Shiki highlights the code, the demo is in demo.tsx.
export default function Page() {
  return <Demo code={<CodePanel snippets={snippets} />} />;
}

const snippets: Snippet[] = [
  {
    title: "Create only after the user did something",
    code: `if (navigator.userActivation.isActive) {
  // Create an instance of a built-in API
  const summarizer = await Summarizer.create();
}`,
  },
  {
    title: "On a click: the click itself is the activation",
    code: `button.addEventListener("click", async () => {
  const summarizer = await Summarizer.create(); // can start the download
});`,
  },
  {
    title: "Follow the download",
    code: `const summarizer = await Summarizer.create({
  monitor(m) {
    m.addEventListener("downloadprogress", (e) => {
      progress.value = e.loaded; // from 0 to 1
    });
  },
});`,
  },
];
