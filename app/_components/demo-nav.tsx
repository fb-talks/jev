"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { allDemos as dmDemos } from "@/app/dm/demos";
import { allDemos as builtInAiDemos } from "@/app/built-in-ai/demos";

// one list per talk: the arrows stay inside the talk of the current demo
const talks = [dmDemos, builtInAiDemos];

// Arrows on the sides of every demo, vertically centered, to the previous and the next demo in talk order.
export function DemoNav() {
  const pathname = usePathname();
  const demos = talks.find((list) => list.some((d) => d.href === pathname));
  if (!demos) return null;
  const i = demos.findIndex((d) => d.href === pathname);
  const prev = demos[i - 1];
  const next = demos[i + 1];

  return (
    <>
      {prev && <Arrow demo={prev} side="left" />}
      {next && <Arrow demo={next} side="right" />}
    </>
  );
}

function Arrow({ demo, side }: { demo: (typeof dmDemos)[number]; side: "left" | "right" }) {
  const label = `${side === "left" ? "Previous" : "Next"}: ${demo.section} · ${demo.title}`;
  return (
    <Link
      href={demo.href}
      aria-label={label}
      title={label}
      className={`fixed top-1/2 z-50 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-300 bg-white/90 text-2xl text-zinc-700 shadow-sm backdrop-blur hover:border-indigo-500 hover:text-indigo-600 dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-zinc-300 ${
        side === "left" ? "left-4" : "right-4"
      }`}
    >
      {side === "left" ? "‹" : "›"}
    </Link>
  );
}
