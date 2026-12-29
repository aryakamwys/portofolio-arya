"use client";

import Link from "next/link";
import Desktop from "@/components/os/Desktop";
import { useIsNarrowViewport } from "@/hooks/useMediaQuery";
import { PROJECTS } from "@/data/projects";

export default function Archive() {
  const narrow = useIsNarrowViewport();
  if (!narrow) return <Desktop />;
  return (
    <main className="fixed inset-0 h-dvh overflow-y-auto overflow-x-hidden bg-[#fff5ad] text-[#111] font-mono p-5">
      <Link href="/" className="inline-flex min-h-11 items-center text-sm">← PORTFOLIO INDEX</Link>
      <h1 className="text-4xl tracking-tighter mt-5 mb-2">02 ARCHIVE</h1>
      <p className="text-xs mb-8">PERSONAL FILES / PROJECT DIRECTORY</p>
      <div className="border-t border-black">
        {PROJECTS.map((project, index) => (
          <details key={project.name} className="border-b border-black py-4">
            <summary className="cursor-pointer min-h-11 text-lg break-words">{String(index + 1).padStart(2, "0")} {project.name}</summary>
            <p className="text-xs mt-2">{project.year} / {project.tags.join(" · ")}</p>
            <p className="text-sm leading-relaxed whitespace-pre-line break-words my-4">{project.description}</p>
            {project.url && <a href={project.url} className="underline inline-flex min-h-11 items-center text-sm">OPEN PROJECT ↗</a>}
          </details>
        ))}
      </div>
      <Link href="/academy" className="inline-flex min-h-11 items-center underline mt-6 text-sm">SELECTED WORK ↗</Link>
    </main>
  );
}
