// Serves the decks locally with caching off, so edits to slides, anim.js/anim.css and the scripts show up on reload.
//   node serve.mjs [dir] [--port 3210]      (dir defaults to docs)
// URLs keep their .html: anim.js finds the current slide from the file name, so no clean-URL redirects.
// Dev mode: every response carries X-Slides-Dev, which makes the speaker notes editable in anim.js, and
// POST /__notes saves an edited section back into the script .md (or the slide's kicker into its .html, or the
// slide status into the deck's _shared/anim.js), and POST /__export renders the exports of
// the Export panel (anim.js: PDF, PNG) with headless Chrome ($CHROME overrides the macOS default path). Listens on localhost only.
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

const args = process.argv.slice(2);
const i = args.indexOf("--port");
const port = i === -1 ? 3210 : Number(args.splice(i, 2)[1]);
const root = path.resolve(args[0] ?? "docs");
const inside = (file) => file === root || file.startsWith(root + path.sep);

const types = {
  ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json",
  ".md": "text/markdown", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".gif": "image/gif", ".webp": "image/webp", ".mp4": "video/mp4", ".pdf": "application/pdf", ".woff2": "font/woff2", ".ico": "image/x-icon",
};
const headers = { "Cache-Control": "no-store", "X-Slides-Dev": "1" };

// { path, original, updated }: replaces the section `original` of a script .md with `updated`.
// 409 when `original` is not in the file exactly once (e.g. the file was edited meanwhile): nothing is written.
const saveNotes = (req, res) => {
  // Only JSON from this origin: a page on another site cannot send it without a CORS preflight, which fails here
  const origin = req.headers.origin;
  if ((origin && new URL(origin).host !== req.headers.host) || req.headers["content-type"] !== "application/json") {
    return res.writeHead(403, headers).end();
  }
  let body = "";
  req.on("data", (c) => {
    body += c;
    if (body.length > 1e6) req.destroy();
  });
  req.on("end", () => {
    try {
      const { path: p, original, updated } = JSON.parse(body);
      const file = path.join(root, decodeURIComponent(p));
      // .md (notes), .html (Slide details), a deck's _shared/anim.js (slideStatus: draft / remove / hidden)
      const deckJs = path.basename(file) === "anim.js" && path.basename(path.dirname(file)) === "_shared";
      if (!inside(file) || !([".md", ".html"].includes(path.extname(file)) || deckJs) || typeof original !== "string" || typeof updated !== "string" || !original) {
        return res.writeHead(400, headers).end();
      }
      const md = fs.readFileSync(file, "utf8");
      if (md.split(original).length !== 2) return res.writeHead(409, headers).end("Section changed in the file");
      fs.writeFileSync(file, md.replace(original, () => updated));
      console.log(`notes saved: ${path.relative(process.cwd(), file)}`);
      res.writeHead(204, headers).end();
    } catch {
      res.writeHead(400, headers).end();
    }
  });
};

// POST /__export { html, shots, name, format }: shots are slide URLs of this server (opened with ?still, their last
// frame). Each one is screenshotted at 2× in headless Chrome, html (the print page built by anim.js, one 1920×1080
// .page per slide with <img data-shot="i">) gets the pictures, then
//   format "pdf" (default): Chrome prints it to <slides folder>/_export/<name>.pdf
//   format "png": each page becomes a PNG (3840×2160) in <slides folder>/_export/<name>/ ("01 - 00.png"…), or
//   <slides folder>/_export/<name>.png when there is one slide
// The reply is { files: [{ url, file, name }] }. Pictures, not iframes: Chrome fails to print a page with dozens
// of slide iframes. One export at a time. POST /__pdf is the same, kept for pages loaded before the rename.
let rendering = false;
const exportPdf = (req, res) => {
  const origin = req.headers.origin;
  if ((origin && new URL(origin).host !== req.headers.host) || req.headers["content-type"] !== "application/json") {
    return res.writeHead(403, headers).end();
  }
  if (rendering) return res.writeHead(409, headers).end("An export is already running");
  let body = "";
  req.on("data", (c) => {
    body += c;
    if (body.length > 5e6) req.destroy();
  });
  req.on("end", async () => {
    let browser, dir;
    try {
      const { html, shots, name, format = "pdf" } = JSON.parse(body);
      const png = format === "png";
      const base = `http://${req.headers.host}/`;
      if (typeof html !== "string" || !Array.isArray(shots) || !shots.length || shots.some((u) => typeof u !== "string" || !u.startsWith(base))) {
        return res.writeHead(400, headers).end();
      }
      // Next to the slides, in _export/ (ignored by git, like the videos and stills of export.mjs)
      const slidesDir = path.dirname(path.join(root, decodeURIComponent(new URL(shots[0]).pathname)));
      const safe = String(name || "slides").replace(/[^\w .+-]/g, "_");
      const outFile = path.join(slidesDir, "_export", `${safe}.${png ? "png" : "pdf"}`);
      if (!inside(outFile)) return res.writeHead(400, headers).end();
      rendering = true;
      dir = fs.mkdtempSync(path.join(os.tmpdir(), "slides-pdf-"));
      const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
      const debug = 9800 + Math.floor(Math.random() * 150);
      browser = spawn(chrome, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--window-size=1920,1080",
        `--remote-debugging-port=${debug}`, `--user-data-dir=${path.join(dir, "profile")}`, "about:blank"], { stdio: "ignore" });
      const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
      let target;
      for (let n = 0; n < 50 && !target; n++) {
        await sleep(200);
        try { target = (await (await fetch(`http://localhost:${debug}/json`)).json()).find((p) => p.type === "page"); } catch {}
      }
      if (!target) throw new Error("Chrome did not start (set $CHROME?)");
      const ws = new WebSocket(target.webSocketDebuggerUrl);
      await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
      let id = 0;
      const pending = {};
      ws.onmessage = (m) => { const d = JSON.parse(m.data); pending[d.id]?.(d); delete pending[d.id]; };
      const send = (method, params = {}) => new Promise((r) => { pending[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
      const evaluate = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result?.result?.value;
      const loaded = async () => {
        for (let n = 0; n < 100 && (await evaluate("document.readyState")) !== "complete"; n++) await sleep(100);
      };

      await send("Emulation.setDeviceMetricsOverride", { width: 1920, height: 1080, deviceScaleFactor: 2, mobile: false });
      for (const [n, url] of shots.entries()) {
        const u = new URL(url);
        u.searchParams.set("still", "");
        await send("Page.navigate", { url: u.href });
        await loaded();
        await evaluate("document.fonts.ready.then(() => new Promise((r) => setTimeout(r, 250)))");
        // PNG keeps the pictures lossless; the PDF takes JPEG, much smaller
        const shot = await send("Page.captureScreenshot", png ? { format: "png" } : { format: "jpeg", quality: 90 });
        fs.writeFileSync(path.join(dir, `shot-${n}.${png ? "png" : "jpg"}`), Buffer.from(shot.result.data, "base64"));
        if ((n + 1) % 10 === 0 || n + 1 === shots.length) console.log(`${format} export: ${n + 1} / ${shots.length} slides`);
      }
      fs.writeFileSync(path.join(dir, "print.html"), html.replace(/data-shot="(\d+)"/g, (_, n) => `src="shot-${n}.${png ? "png" : "jpg"}"`));
      await send("Page.navigate", { url: `file://${path.join(dir, "print.html")}` });
      await loaded();
      for (let n = 0; n < 100 && !(await evaluate("window.pdfReady === true")); n++) await sleep(100);
      const toUrl = (f) => "/" + path.relative(root, f).split(path.sep).map(encodeURIComponent).join("/");
      const reply = (files) => res.writeHead(200, { ...headers, "Content-Type": "application/json" })
        .end(JSON.stringify({ files: files.map((f) => ({ url: toUrl(f), file: path.relative(process.cwd(), f), name: path.basename(f) })) }));
      if (png) {
        // One picture per page of the print page, each 1920×1080 at 2×
        const names = await evaluate("JSON.stringify([...document.querySelectorAll('.page')].map((p) => p.dataset.name))");
        const pages = JSON.parse(names || "[]");
        const out = pages.length === 1 ? [outFile] : pages.map((n, i) => path.join(slidesDir, "_export", safe, `${String(i + 1).padStart(2, "0")} - ${String(n || i + 1).replace(/[^\w .+-]/g, "_")}.png`));
        if (out.some((f) => !inside(f))) return res.writeHead(400, headers).end();
        fs.mkdirSync(path.dirname(out[0]), { recursive: true });
        if (pages.length > 1) for (const f of fs.readdirSync(path.dirname(out[0]))) if (f.endsWith(".png")) fs.rmSync(path.join(path.dirname(out[0]), f));
        for (const [i, f] of out.entries()) {
          const shot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: 0, y: i * 1080, width: 1920, height: 1080, scale: 1 } });
          if (!shot.result) throw new Error(shot.error?.message ?? "Screenshot failed");
          fs.writeFileSync(f, Buffer.from(shot.result.data, "base64"));
        }
        ws.close();
        console.log(`png exported: ${path.relative(process.cwd(), pages.length === 1 ? out[0] : path.dirname(out[0]))} (${out.length} slides)`);
        return reply(out);
      }
      console.log("pdf export: printing");
      // As a stream, read in chunks: a PDF of dozens of slides is too big for a single DevTools message
      const pdf = await send("Page.printToPDF", { preferCSSPageSize: true, printBackground: true, transferMode: "ReturnAsStream" });
      if (!pdf.result) throw new Error(pdf.error?.message ?? "Printing failed");
      const chunks = [];
      for (;;) {
        const { result: c } = await send("IO.read", { handle: pdf.result.stream, size: 1 << 20 });
        chunks.push(Buffer.from(c.data, c.base64Encoded ? "base64" : "utf8"));
        if (c.eof) break;
      }
      await send("IO.close", { handle: pdf.result.stream });
      ws.close();
      const file = Buffer.concat(chunks);
      fs.mkdirSync(path.dirname(outFile), { recursive: true });
      fs.writeFileSync(outFile, file);
      console.log(`pdf exported: ${path.relative(process.cwd(), outFile)} (${shots.length} slides, ${(file.length / 1e6).toFixed(1)} MB)`);
      reply([outFile]);
    } catch (e) {
      console.error(`export failed: ${e.message}`);
      if (!res.headersSent) res.writeHead(500, headers).end(e.message);
    } finally {
      rendering = false;
      browser?.kill();
      if (dir) setTimeout(() => fs.rmSync(dir, { recursive: true, force: true }), 2000);
    }
  });
};

// Decks are the folders of root with a slides/ folder; a deck's first slide is its first .html by name
const decks = () => fs.readdirSync(root).filter((d) => fs.existsSync(path.join(root, d, "slides"))).sort();
const firstSlide = (dir) => {
  const slides = path.join(dir, "slides");
  const html = fs.existsSync(slides) ? fs.readdirSync(slides).filter((f) => f.endsWith(".html")).sort() : [];
  return html.length ? path.join(slides, html[0]) : null;
};
// The root page: one card per deck with the preview of its first slide (its last frame, ?still), its title, the
// slide count (slideStatus of the deck's _shared/anim.js: "hidden" slides are out of the talk), the last edit and
// the scripts (.md) next to the slides
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const url = (f) => "/" + path.relative(root, f).split(path.sep).map(encodeURIComponent).join("/");
const deckInfo = (d) => {
  const dir = path.join(root, d);
  const slides = fs.readdirSync(path.join(dir, "slides")).filter((f) => f.endsWith(".html")).sort();
  const first = firstSlide(dir);
  const title = first ? (fs.readFileSync(first, "utf8").match(/<title>([^<]*)<\/title>/)?.[1] ?? "") : "";
  let status = {};
  try {
    const js = fs.readFileSync(path.join(dir, "slides", "_shared", "anim.js"), "utf8");
    const block = js.match(/slideStatus\s*=\s*\{([\s\S]*?)\}/)?.[1] ?? "";
    for (const [, f, s] of block.matchAll(/["']([^"']+\.html)["']\s*:\s*["'](\w+)["']/g)) if (slides.includes(f)) status[f] = s;
  } catch {}
  const count = (s) => Object.values(status).filter((v) => v === s).length;
  const edited = Math.max(...slides.map((f) => fs.statSync(path.join(dir, "slides", f)).mtimeMs));
  const scripts = fs.readdirSync(dir).filter((f) => f.endsWith(".md")).sort();
  return {
    d, first, slides: slides.length, inTalk: slides.length - count("hidden"),
    draft: count("draft"), remove: count("remove"), hidden: count("hidden"),
    title: title.replace(/^\s*[\w.]+\s*·\s*/, "").trim() || d, edited, scripts,
  };
};
const deckList = () => {
  const when = (ms) => new Date(ms).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  const cards = decks().map(deckInfo).sort((a, b) => b.edited - a.edited).map((k) => `
  <article class="deck">
    <a class="shot" href="/${encodeURIComponent(k.d)}/" aria-label="Open ${esc(k.title)}">
      ${k.first ? `<iframe src="${url(k.first)}?still" loading="lazy" tabindex="-1" aria-hidden="true"></iframe>` : ""}
    </a>
    <div class="body">
      <p class="kicker">${esc(k.d)}</p>
      <h2><a href="/${encodeURIComponent(k.d)}/">${esc(k.title)}</a></h2>
      <p class="count"><strong>${k.inTalk}</strong> slide${k.inTalk === 1 ? "" : "s"} in the talk${k.hidden ? ` <span class="muted">· ${k.slides} in total</span>` : ""}</p>
      <p class="tags">${[
        k.draft && `<span class="tag draft">${k.draft} draft</span>`,
        k.remove && `<span class="tag remove">${k.remove} to remove</span>`,
        k.hidden && `<span class="tag hidden">${k.hidden} hidden</span>`,
      ].filter(Boolean).join("")}</p>
      <p class="meta">Last edit <time>${when(k.edited)}</time></p>
      ${k.scripts.length ? `<p class="scripts">${k.scripts.map((s) => `<a href="/${encodeURIComponent(k.d)}/${encodeURIComponent(s)}">${esc(s)}</a>`).join("")}</p>` : ""}
    </div>
  </article>`).join("");
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Slides</title>
<style>
  :root { color-scheme: light dark; --bg: #f4f4f6; --card: #fff; --fg: #17171c; --muted: #6b6b78; --line: #e2e2e8; --accent: #e6007e; }
  @media (prefers-color-scheme: dark) { :root { --bg: #111115; --card: #1b1b21; --fg: #f0f0f4; --muted: #9a9aa8; --line: #2c2c35; } }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--bg); color: var(--fg); font: 15px/1.5 system-ui, -apple-system, sans-serif; }
  main { max-width: 1280px; margin: 0 auto; padding: 40px 16px 64px; }
  header { display: flex; align-items: baseline; gap: 12px; margin-bottom: 28px; }
  h1 { margin: 0; font-size: 28px; letter-spacing: -.02em; }
  header span { color: var(--muted); }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 380px), 1fr)); gap: 24px; }
  .deck { background: var(--card); border: 1px solid var(--line); border-radius: 14px; overflow: hidden; display: flex; flex-direction: column; transition: transform .15s, box-shadow .15s; }
  .deck:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgb(0 0 0 / .12); }
  .shot { display: block; position: relative; aspect-ratio: 16 / 9; overflow: hidden; background: #000; border-bottom: 1px solid var(--line); }
  .shot iframe { position: absolute; inset: 0; width: 1920px; height: 1080px; border: 0; transform: scale(var(--s, .2)); transform-origin: 0 0; pointer-events: none; }
  .body { padding: 16px 18px 18px; display: grid; gap: 6px; }
  .body p { margin: 0; }
  .kicker { color: var(--accent); font: 600 12px/1.4 ui-monospace, Menlo, monospace; letter-spacing: .04em; text-transform: uppercase; }
  h2 { margin: 0; font-size: 20px; line-height: 1.25; letter-spacing: -.01em; }
  h2 a { color: inherit; text-decoration: none; }
  h2 a:hover { text-decoration: underline; }
  .count strong { font-size: 18px; }
  .muted, .meta { color: var(--muted); }
  .meta { font-size: 13px; }
  .tags { display: flex; flex-wrap: wrap; gap: 6px; }
  .tags:empty { display: none; }
  .tag { font-size: 12px; font-weight: 600; padding: 2px 8px; border-radius: 99px; }
  .tag.draft { background: #fff3cd; color: #7a5600; }
  .tag.remove { background: #fde2e2; color: #9b1c1c; }
  .tag.hidden { background: var(--line); color: var(--muted); }
  .scripts { display: flex; flex-wrap: wrap; gap: 6px 12px; padding-top: 6px; border-top: 1px solid var(--line); margin-top: 4px; font-size: 13px; }
  .scripts a { color: var(--muted); }
  .scripts a::before { content: "📄 "; }
</style>
<main>
  <header><h1>Slides</h1><span>${decks().length} decks</span></header>
  <div class="grid">${cards}</div>
</main>
<script>
  // The previews are 1920×1080 pages scaled to the card width
  const fit = () => document.querySelectorAll(".shot").forEach((s) => s.style.setProperty("--s", s.clientWidth / 1920));
  new ResizeObserver(fit).observe(document.body);
</script>
</html>`;
};

http.createServer((req, res) => {
  if (req.url === "/__notes") return req.method === "POST" ? saveNotes(req, res) : res.writeHead(405, headers).end();
  if (req.url === "/__export" || req.url === "/__pdf") return req.method === "POST" ? exportPdf(req, res) : res.writeHead(405, headers).end();
  let file = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!inside(file)) return res.writeHead(403, headers).end();
  if (fs.existsSync(file) && fs.statSync(file).isDirectory() && !fs.existsSync(path.join(file, "index.html"))) {
    // A deck folder (or its slides/ folder) jumps to the first slide; the root lists the decks
    if (path.resolve(file) === root) return res.writeHead(200, { ...headers, "Content-Type": "text/html; charset=utf-8" }).end(deckList());
    const first = firstSlide(path.basename(file) === "slides" ? path.dirname(file) : file);
    if (first) return res.writeHead(302, { ...headers, Location: "/" + path.relative(root, first).split(path.sep).join("/") }).end();
  }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
  fs.readFile(file, (err, data) => {
    if (err) return res.writeHead(404, headers).end("Not found");
    res.writeHead(200, {
      ...headers,
      "Content-Type": `${types[path.extname(file).toLowerCase()] ?? "application/octet-stream"}; charset=utf-8`,
    }).end(data);
  });
}).listen(port, "localhost", () => {
  console.log(`Slides: http://localhost:${port}/ (serving ${path.relative(process.cwd(), root) || "."}, no cache, notes editable)`);
  for (const d of decks()) console.log(`  ${d}: http://localhost:${port}/${d}/`);
});
