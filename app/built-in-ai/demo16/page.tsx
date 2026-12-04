import { CodePanel, type Snippet } from "@/app/_components/code";
import Demo from "./demo";

// Slides 11 and 11b: the Decisions API (window.DecisionModel), in Dev Trial. A server component: Shiki highlights the code,
// the demo is in demo.tsx. Code as in the explainer: github.com/explainers-by-googlers/decisions-api
export default function Page() {
  return <Demo code={<CodePanel snippets={snippets} />} />;
}

const snippets: Snippet[] = [
  {
    title: "A schema: your questions, your options",
    code: `const schema = {
  expectedInputs: [{ type: 'text', languages: ['en'] }],
  questions: [
    { id: 'category', type: 'choice', prompt: 'Which team should handle this support message?',
      options: [
        { label: 'bug', description: 'Something is broken, crashes or returns errors' },
        { label: 'billing', description: 'Invoices, payments, refunds or plans' },
        // …account, feature_request, other
      ] },
    { id: 'urgency', type: 'score', prompt: 'How urgent is this message, from 1 to 4?',
      options: [{ label: '1' }, { label: '2' }, { label: '3' }, { label: '4' }] },
    { id: 'contains_secrets', type: 'boolean', prompt: 'Does it contain personal info, API keys or passwords?' },
  ],
};`,
  },
  {
    title: "Check, create, decide",
    code: `// Dev trial: chrome://flags/#decisions-api (or the Web AI Studio extension)
if ('DecisionModel' in self) {
  const status = await DecisionModel.availability(schema);
  if (status !== 'unavailable') {
    const model = await DecisionModel.create(schema); // on a click: it may download the model
    const { category, urgency, contains_secrets } = await model.decide(message);
    // category -> { label: 'bug', confidence: 0.92, probabilities: { … } }
    if (category.confidence > 0.85) routeTo(category.label);
    else askTheUser(category.probabilities);
  }
}`,
  },
];
