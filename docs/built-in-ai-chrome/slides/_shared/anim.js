// Settings of the docs/built-in-ai-chrome/slides deck. The runtime (playback, stops, notes, drawing, options) is the
// shared engine in docs/_engine/, the same for every deck: change it there. It is loaded right below.

// Slide order: add new pages here
const slides = [
  "00-copertina.html",
  "01-speaker.html",
  "02-cos-e.html",
  "02a-modelli.html",
  "02b-vantaggi.html",
  "02c-ibrido.html",
  "02d-api.html",
  "03-requisiti.html",
  "03a-download.html",
  "03b-attivazione.html",
  "03c-debug.html",
  "04-stato-api.html",
  "05-summarizer.html",
  "05a-create.html",
  "05b-opzioni.html",
  "05c-tipi.html",
  "05d-summarize.html",
  "05e-lingue.html",
  "05f-dove.html",
  "05g-testi-lunghi.html",
  "05h-costi.html",
  "06-translator.html",
  "06a-translator-codice.html",
  "06b-translator-stream.html",
  "07-language-detector.html",
  "07a-detect.html",
  "07b-insieme.html",
  "08-writer.html",
  "08a-rewriter.html",
  "08b-writer-stato.html",
  "09-proofreader.html",
  "09a-proofread.html",
  "10-prompt.html",
  "10a-prompt-sessione.html",
  "10b-prompt-json.html",
  "10c-prompt-immagini.html",
  "10d-prompt-contesto.html",
  "99-chiusura.html",
];

// Speaker notes and slide titles: for each slide, the section of this script that holds its 🎬 link
const SCRIPT = "../01-built-in-ai-chrome-script.md";

document.write(`<script src="${new URL("../../../_engine/anim.js", document.currentScript.src).href}"><\/script>`);
