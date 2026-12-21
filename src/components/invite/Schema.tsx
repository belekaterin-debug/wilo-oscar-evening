import type { KeyboardEvent } from "react";

import { PROGRAM, type NodeId } from "@/lib/program";
import { NodeIcon } from "./NodeIcon";

type Pt = readonly [number, number];

interface Layout {
  w: number;
  h: number;
  nodes: readonly Pt[];
  pipe: readonly Pt[];
  pumps: readonly Pt[];
  valves: readonly (readonly [number, number, "h" | "v"])[];
  /** куда ставить подпись узла */
  label: (i: number) => { dx: number; dy: number; anchor: "start" | "middle" | "end" };
}

const WIDE: Layout = {
  w: 1000,
  h: 520,
  nodes: [
    [110, 350],
    [305, 170],
    [500, 350],
    [695, 170],
    [890, 350],
  ],
  pipe: [
    [14, 350],
    [208, 350],
    [208, 170],
    [402, 170],
    [402, 350],
    [598, 350],
    [598, 170],
    [792, 170],
    [792, 350],
    [986, 350],
  ],
  pumps: [
    [208, 260],
    [598, 260],
  ],
  valves: [
    [402, 260, "v"],
    [792, 260, "v"],
  ],
  label: () => ({ dx: 0, dy: 78, anchor: "middle" }),
};

const TALL: Layout = {
  w: 360,
  h: 930,
  nodes: [
    [96, 100],
    [264, 280],
    [96, 460],
    [264, 640],
    [96, 820],
  ],
  pipe: [
    [96, 14],
    [96, 190],
    [264, 190],
    [264, 370],
    [96, 370],
    [96, 550],
    [264, 550],
    [264, 730],
    [96, 730],
    [96, 916],
  ],
  pumps: [
    [180, 190],
    [180, 550],
  ],
  valves: [
    [180, 370, "h"],
    [180, 730, "h"],
  ],
  label: (i) =>
    i % 2 === 0 ? { dx: 62, dy: -8, anchor: "start" } : { dx: -62, dy: -8, anchor: "end" },
};

function SchemaSvg({
  layout,
  onSelect,
  className,
}: {
  layout: Layout;
  onSelect: (id: NodeId) => void;
  className: string;
}) {
  const d = layout.pipe.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`).join(" ");
  const wide = layout.w > layout.h;

  return (
    <svg
      viewBox={`0 0 ${layout.w} ${layout.h}`}
      className={className}
      role="group"
      aria-label="Схема вечера"
      fontFamily="var(--font-mono)"
    >
      {/* трубопровод */}
      <path
        d={d}
        fill="none"
        stroke="var(--primary)"
        strokeOpacity="0.28"
        strokeWidth="12"
        strokeLinejoin="round"
      />
      <path
        d={d}
        fill="none"
        stroke="var(--foreground)"
        strokeOpacity="0.9"
        strokeWidth="1.5"
        strokeLinejoin="round"
        className="pipe-flow"
      />

      {/* оси аксонометрии */}
      <g
        transform={wide ? `translate(60 ${layout.h - 70})` : `translate(${layout.w - 70} 60)`}
        stroke="var(--foreground)"
        strokeOpacity="0.6"
        strokeWidth="1"
        fill="var(--foreground)"
        fillOpacity="0.7"
        fontSize="10"
      >
        <path d="M0 0V-34M0 0l29 17M0 0l-29 17" fill="none" />
        <text x="4" y="-36" stroke="none">
          Z
        </text>
        <text x="32" y="24" stroke="none">
          X
        </text>
        <text x="-40" y="24" stroke="none">
          Y
        </text>
      </g>

      {wide && (
        <g fontSize="11" fill="var(--foreground)" fillOpacity="0.7">
          <text x="20" y="338">
            Т1 →
          </text>
          <text x="930" y="338">
            → 22:30
          </text>
          <path d="M110 60H890" stroke="var(--foreground)" strokeOpacity="0.45" strokeWidth="0.8" />
          <path
            d="M110 52v16M890 52v16M104 66l12-12M884 66l12-12"
            stroke="var(--foreground)"
            strokeOpacity="0.45"
            strokeWidth="0.8"
          />
          <text x="500" y="50" textAnchor="middle">
            L = 5,5 ч · 17:00 — 22:30
          </text>
          <text x="940" y={layout.h - 24} textAnchor="end" fillOpacity="0.5">
            М 1:1 · СХЕМА АКСОНОМЕТРИЧЕСКАЯ
          </text>
        </g>
      )}

      {/* арматура */}
      {layout.valves.map(([x, y, dir]) => (
        <g key={`v${x}-${y}`} transform={`translate(${x} ${y}) rotate(${dir === "v" ? 90 : 0})`}>
          <path
            d="M-14 -9L0 0L-14 9zM14 -9L0 0L14 9z"
            fill="var(--ink)"
            stroke="var(--primary)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M0 0V-14M-7 -14H7" stroke="var(--primary)" strokeWidth="1.5" />
        </g>
      ))}

      {/* насосы Wilo */}
      {layout.pumps.map(([x, y], i) => (
        <g key={`p${x}-${y}`} transform={`translate(${x} ${y})`}>
          <circle r="21" fill="var(--ink)" stroke="var(--primary)" strokeWidth="1.5" />
          <path
            d={wide ? "M-11 9L0 -13L11 9z" : "M-9 -11L13 0L-9 11z"}
            fill="none"
            stroke="var(--foreground)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <text
            x={wide ? -30 : 0}
            y={wide ? -2 : -30}
            textAnchor={wide ? "end" : "middle"}
            fontSize="13"
            fontWeight="700"
            fill="var(--foreground)"
          >
            Wilo
          </text>
          <text
            x={wide ? -30 : 0}
            y={wide ? 13 : 40}
            textAnchor={wide ? "end" : "middle"}
            fontSize="10"
            fill="var(--foreground)"
            fillOpacity="0.7"
          >
            Н-{i + 1}
          </text>
        </g>
      ))}

      {/* интерактивные узлы */}
      {PROGRAM.map((node, i) => {
        const pos = layout.nodes[i];
        if (!pos) return null;
        const lbl = layout.label(i);
        const activate = () => onSelect(node.id);
        const onKey = (e: KeyboardEvent<SVGGElement>) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            activate();
          }
        };
        return (
          <g key={node.id} transform={`translate(${pos[0]} ${pos[1]})`}>
            <circle
              r="46"
              fill="none"
              stroke="var(--gold-soft)"
              strokeWidth="2"
              pointerEvents="none"
              className="node-pulse"
              style={{ animationDelay: `${i * 0.35}s` }}
            />
            <g
              className="schema-node"
              role="button"
              tabIndex={0}
              aria-label={`${node.code} — ${node.title}`}
              onClick={activate}
              onKeyDown={onKey}
            >
              <rect
                x={lbl.anchor === "end" ? -150 : -50}
                y={-50}
                width={lbl.anchor === "middle" ? 100 : 200}
                height={lbl.anchor === "middle" ? 152 : 100}
                fill="transparent"
              />
              <circle
                r="46"
                fill="var(--ink)"
                stroke="var(--primary)"
                strokeWidth="2"
                className="node-ring"
              />
              <circle
                r="39"
                fill="none"
                stroke="var(--primary)"
                strokeOpacity="0.4"
                strokeWidth="0.8"
                strokeDasharray="2 4"
              />
              <g
                transform="translate(-24 -24)"
                fill="none"
                stroke="var(--foreground)"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="node-icon"
              >
                <NodeIcon id={node.id} />
              </g>
              <text
                x={lbl.dx}
                y={lbl.dy}
                textAnchor={lbl.anchor}
                fontSize="17"
                fontWeight="700"
                fill="var(--gold-soft)"
              >
                {node.code}
              </text>
              <text
                x={lbl.dx}
                y={lbl.dy + 19}
                textAnchor={lbl.anchor}
                fontSize="12"
                fill="var(--foreground)"
                fillOpacity="0.85"
              >
                {node.timing.split(" — ")[0]}
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

export function Schema({ onSelect }: { onSelect: (id: NodeId) => void }) {
  return (
    <>
      <SchemaSvg layout={WIDE} onSelect={onSelect} className="hidden w-full md:block" />
      <SchemaSvg layout={TALL} onSelect={onSelect} className="mx-auto w-full max-w-sm md:hidden" />
    </>
  );
}
