// The talks with demos in this app, as listed by the home page: each one lives in its own folder of app/,
// and that folder is its URL (app/dm → /dm). The slides and scripts of each talk are in docs/<deck>/.
export const talks = [
  {
    href: "/dm",
    title: "Decision Models",
    subtitle: "Jev + Gemini Decision API",
    text: "Typed questions, probabilities and thresholds instead of paragraphs: moderation, routing, images, and Jev side by side with Gemini.",
    deck: "decision-models",
  },
  {
    href: "/built-in-ai",
    title: "Built-in AI in Chrome",
    subtitle: "Gemini Nano, on-device",
    text: "The AI APIs that run inside the browser: no server, no API key, works offline.",
    deck: "built-in-ai-chrome",
  },
];
