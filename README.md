# Jev demos

Demos and talk material about Jev, TypeSafe AI's decision model, alone and together with Gemini.

- **Slides:** https://fb-talks.github.io/jev/
- **Demos:** https://jev-eight-mu.vercel.app/

## Structure: one folder per talk

```
docs/                          everything that is not code, one folder per talk
  _engine/                     the slide engine shared by every deck
  decision-models/             Jev + Gemini Decision API
    01-intro-jev-video-script.md   script and speaker notes
    01-intro-jev.md                notes, facts and sources
    articles/                      blog articles
    video-course/                  texts of the video course landing page
    slides/                        animated slides
  digital-assembly-line/       speaker-notes.md + slides/
  built-in-ai-chrome/          01-built-in-ai-chrome-script.md + slides/
app/                           the Next.js demo app (one app, deployed on Vercel)
  page.tsx, talks.ts           start page: pick a talk
  dm/                          /dm: demos of the decision-models talk (/dm/1-jev/demo1…)
  built-in-ai/                 /built-in-ai: demos of the built-in-ai-chrome talk
  _components/, layout.tsx     shared by every demo
lib/                           server helpers shared by the demos (keys, Gemini)
```

A new talk gets its folder in `docs/<talk>/`; if it has demos, they go in `app/<short-name>/` (its URL) and the talk is
added to `app/talks.ts`. The old addresses of the decision-models demos (`/1-jev/demo1`…) redirect to `/dm/…` (next.config.ts).

## Commands

```bash
npm run dev             # demos, in development: http://localhost:3100 (talk menu; /dm, /built-in-ai)
npm run build && npm run start   # demos, production build: http://localhost:3100
npm run slides          # every deck: http://localhost:3210 (index with a preview of each talk)
npm run slides:export -- docs/<talk>/slides   # MP4 and PNG of a deck, in docs/<talk>/slides/_export/
npm run chrome:zero     # a separate Chrome with no built-in AI models, on /built-in-ai (macOS)
npm run chrome:reset    # delete that Chrome's data, models included (close it first)
```

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
