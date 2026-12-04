import Link from "next/link";
import { DemoNav } from "@/app/_components/demo-nav";

// Every page of the Built-in AI talk gets a fixed back button to the talk menu, and the demos get arrows to the previous and next one.
export default function Layout({ children }: LayoutProps<"/built-in-ai">) {
  return (
    <>
      <Link
        href="/"
        aria-label="All talks"
        title="All talks"
        className="fixed left-4 top-4 z-50 flex h-9 w-9 items-center justify-center rounded-full border border-zinc-300 bg-white/90 text-lg text-zinc-700 shadow-sm backdrop-blur hover:border-indigo-500 hover:text-indigo-600 dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-zinc-300"
      >
        ←
      </Link>
      <DemoNav />
      {/* Geist (globals.css sets Arial on the body) and a soft glow behind the page */}
      <div className="relative flex flex-1 flex-col font-sans">
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgb(99_102_241/0.12),transparent)] dark:bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgb(99_102_241/0.18),transparent)]"
        />
        {children}
      </div>
    </>
  );
}
