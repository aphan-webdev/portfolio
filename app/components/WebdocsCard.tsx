"use client";

import { useState } from "react";
import Image from "next/image";
import { PROJECTS } from "../../constants";
import ProjectModal from "./ProjectModal";

const project = PROJECTS.find((p) => p.id === "webdocs");

// "short" is the wide, short card in the single-column grid (up to 560px, see
// globals.css); "tall" is the card's shape in every wider grid.
const SCREENSHOTS = [
  { src: "/images/webdocs-1.png", short: "top-[2%] -left-[6%]", tall: "min-[561px]:-ml-[6%]" },
  { src: "/images/webdocs-2.png", short: "top-[27%] right-[16%]", tall: "min-[561px]:ml-[32%]" },
  { src: "/images/webdocs-3.png", short: "top-[54%] left-[2%]", tall: "min-[561px]:-ml-[6%]" },
];

export default function WebdocsCard() {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="rounded-2xl relative overflow-hidden"
      style={{ background: "rgb(223, 116, 54)", gridArea: "webdocs" }}
    >
      <h2 className="absolute top-5 right-4 z-10 [writing-mode:vertical-rl] text-xl min-[560px]:text-2xl font-black text-gray-900 leading-none">
        Webdocs
      </h2>

      <div className="absolute inset-0 min-[561px]:top-[10%] min-[561px]:-bottom-4 min-[561px]:flex min-[561px]:flex-col min-[561px]:justify-between">
        {SCREENSHOTS.map(({ src, short, tall }) => (
          <div
            key={src}
            // The tall min-height keeps narrow cards filled; object-cover crops the right side.
            className={`absolute ${short} w-[46%] min-w-[187px] aspect-[2/1] overflow-hidden shadow-lg min-[561px]:relative min-[561px]:inset-auto min-[561px]:w-[78%] min-[561px]:min-w-0 min-[561px]:min-h-[27%] min-[561px]:shrink-0 ${tall}`}
          >
            <Image src={src} alt="" fill sizes="(max-width: 560px) 50vw, (max-width: 900px) 45vw, max(20vw, 300px)" className="object-cover object-left-top" />
          </div>
        ))}
      </div>

      <button
        onClick={() => setOpen(true)}
        aria-label="View Webdocs project details"
        className="absolute bottom-4 right-4 z-10 w-8 h-8 rounded-2xl bg-black/10 flex items-center justify-center font-bold text-xl text-gray-900 hover:bg-black/20 transition-colors"
      >
        +
      </button>

      {open && project && (
        <ProjectModal project={project} onClose={() => setOpen(false)} />
      )}
    </div>
  );
}
