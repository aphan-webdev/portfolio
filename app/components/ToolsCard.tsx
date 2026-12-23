import Image from "next/image";
import { TOOLS } from "../../constants";

export default function ToolsCard() {
  return (
    <div
      className="@container relative rounded-2xl overflow-hidden"
      style={{ background: "rgba(125, 183, 200, 1)", gridArea: "tools" }}
    >
      <h2 className="absolute inset-0 flex items-center justify-center text-4xl font-black text-white/30">
        Tools
      </h2>
      <ul>
        {TOOLS.map((tool) => (
          <li
            key={tool.name}
            title={tool.name}
            // Scale with the card's width so icons don't collide when it's narrow.
            className="absolute size-[min(2.25rem,11cqw)] -translate-x-1/2 -translate-y-1/2 drop-shadow-md"
            style={{ left: `${tool.x}%`, top: `${tool.y}%` }}
          >
            <Image src={tool.icon} alt={tool.name} fill />
          </li>
        ))}
      </ul>
    </div>
  );
}
