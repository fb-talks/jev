// Settings of the docs/built-in-ai-chrome/slides deck. The runtime (playback, stops, notes, drawing, options) is the
// shared engine in docs/_engine/, the same for every deck: change it there. It is loaded right below.

// Slide order: add new pages here
const slides = [
  "00-copertina.html",
  "01-speaker.html",
  "99-chiusura.html",
];

// Speaker notes and slide titles: for each slide, the section of this script that holds its 🎬 link
const SCRIPT = "../01-built-in-ai-chrome-script.md";

document.write(`<script src="${new URL("../../../_engine/anim.js", document.currentScript.src).href}"><\/script>`);
