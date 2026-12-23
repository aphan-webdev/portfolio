"use client";

import { useState } from "react";
import Image from "next/image";
import { PROJECTS } from "../../constants";
import ProjectModal from "./ProjectModal";

const project = PROJECTS.find((p) => p.id === "course-builder");

export default function CourseBuilderCard() {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="rounded-2xl relative overflow-hidden"
      style={{ background: "rgba(212, 80, 80, 1)", gridArea: "course-builder" }}
    >
      <button
        onClick={() => setOpen(true)}
        aria-label="View Course Builder project details"
        className="absolute top-4 left-4 z-10 w-8 h-8 rounded-2xl bg-black/10 flex items-center justify-center font-bold text-xl text-gray-900 hover:bg-black/20 transition-colors"
      >
        +
      </button>

      <h2 className="absolute bottom-5 left-4 z-10 text-xl min-[560px]:text-2xl font-black text-gray-900 leading-none">
        Course
        <br />
        Builder
      </h2>

      {/* Left edge uses max() so the image never slides under the title on narrow cards */}
      <div className="absolute top-[14%] left-[max(7.5rem,38%)] h-full aspect-[12/7] overflow-hidden shadow-xl">
        <Image
          src="/images/course-builder.png"
          alt=""
          fill
          sizes="350px"
          className="object-cover object-left-top"
        />
      </div>

      {open && project && (
        <ProjectModal project={project} onClose={() => setOpen(false)} />
      )}
    </div>
  );
}
