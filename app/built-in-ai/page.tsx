import Link from "next/link";

// The demos of the Built-in AI in Chrome talk (/built-in-ai): none yet, they will be added here one by one.
export default function Page() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-10">
      <header className="flex flex-col gap-2">
        <Link href="/" className="text-sm text-zinc-500 hover:text-indigo-600">← All talks</Link>
        <h1 className="text-2xl font-semibold">Built-in AI in Chrome</h1>
        <p className="text-zinc-600 dark:text-zinc-400">Gemini Nano, on-device: the AI APIs that run inside the browser.</p>
      </header>
      <p className="rounded-xl border border-dashed border-zinc-300 p-6 text-center text-zinc-500 dark:border-zinc-700">
        No demos yet.
      </p>
    </main>
  );
}
