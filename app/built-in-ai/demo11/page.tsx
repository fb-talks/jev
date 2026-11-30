import { CodePanel, type Snippet } from "@/app/_components/code";
import Demo from "./demo";

// Slide 08b: structured output. A server component: Shiki highlights the code, the demo is in demo.tsx.
export default function Page() {
  return <Demo code={<CodePanel snippets={snippets} />} />;
}

const snippets: Snippet[] = [
  {
    title: "A JSON Schema as responseConstraint",
    code: `const schema = {
  type: 'object',
  properties: {
    product: { type: 'string', enum: ['shoes', 'headphones', 'coffee machine', 'other'] },
    sentiment: { type: 'string', enum: ['positive', 'negative', 'mixed'] },
    stars: { type: 'integer', minimum: 1, maximum: 5 },
    issue: { type: 'string' },
  },
  required: ['product', 'sentiment', 'stars', 'issue'],
};

const json = await session.prompt(review, { responseConstraint: schema });
const data = JSON.parse(json); // always valid JSON`,
  },
];
