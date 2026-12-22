"use client";

import { useRef, useState } from "react";
import { HairFigure, IsoBox, approach, arrowKeys, iso, pts, tone, useFigure, useFrame } from "@/components/case-studies/shared/figures/kit";
import { podium } from "@/data/inferathon";

const O: [number, number] = [250, 220];
const S = 92; // block footprint
// On the line x = -y, so the blocks stand side by side rather than one behind the other.
const blocks = [
  { x: -70 - 46, y: 70 - 46, h: 96 },
  { x: 70 - 46, y: -70 - 46, h: 96 },
];

/**
 * Two blocks of the same height on a floor plate, one per winner. On their own they rise in turn with a
 * marker over the top; the pointer lifts the block it is over.
 */
export default function Podium({ surface = "ink-2" }: { surface?: "ink" | "ink-2" }) {
  const { box, pointer, visible, reduce } = useFigure();
  const lift = useRef(blocks.map(() => 0));
  const [sel, setSel] = useState<number | null>(null);

  const pick = () => {
    if (sel !== null) return sel;
    if (pointer.current.inside) {
      let best = 0, d = Infinity;
      blocks.forEach((b, i) => {
        const [sx] = iso(b.x + S / 2, b.y + S / 2, 0, ...O);
        const dd = Math.abs(sx - pointer.current.x);
        if (dd < d) { d = dd; best = i; }
      });
      return best;
    }
    return reduce ? 0 : Math.floor(t / 2.4) % blocks.length;
  };

  const t = useFrame(visible && !reduce, (dt) => {
    const p = pick();
    lift.current = lift.current.map((v, i) => approach(v, p === i ? 1 : 0, dt, 7));
  });

  const p = pick();
  const w = podium[p];
  const caption = `Winner, Track ${w.track} · ${w.name} · ${w.team}`;

  // floor plate with a grid
  const fl = (x: number, y: number) => iso(x, y, 0, ...O);
  const floor = [fl(-140, -140), fl(140, -140), fl(140, 140), fl(-140, 140)];
  const gridLines = [] as [number, number][][];
  for (let x = -140; x <= 140; x += 35) gridLines.push([fl(x, -140), fl(x, 140)]);
  for (let y = -140; y <= 140; y += 35) gridLines.push([fl(-140, y), fl(140, y)]);

  return (
    <HairFigure
      box={box}
      surface={surface}
      label="Two winners side by side: Landmark, Track 2, and Tailorcut, Track 1"
      caption={caption}
      onKeyDown={arrowKeys(blocks.length, sel ?? -1, setSel)}
      onBlur={() => setSel(null)}
      announce={sel !== null}
    >
      <polygon points={pts(floor)} fill="none" stroke={tone.mid} />
      {gridLines.map((l, i) => <line key={i} x1={l[0][0]} y1={l[0][1]} x2={l[1][0]} y2={l[1][1]} stroke={tone.lo} />)}

      {blocks.map((b, i) => {
        const L = reduce ? (i === p ? 1 : 0) : lift.current[i];
        const h = b.h + L * 22;
        const lit = i === p;
        // the place number, set on the block's front-left face (the plane y = b.y + S)
        const [fx, fy] = iso(b.x + S * 0.5, b.y + S, h * 0.5, ...O);
        const top = iso(b.x + S / 2, b.y + S / 2, h, ...O);
        const bob = reduce ? 0 : Math.sin(t * 2.4) * 3;
        return (
          <g key={i}>
            <IsoBox x={b.x} y={b.y} w={S} d={S} h={h} lit={lit} o={O} />
            <text
              transform={`matrix(0.866 0.5 0 1 ${fx} ${fy})`}
              textAnchor="middle"
              fontSize={30}
              fill={lit ? tone.hiText : tone.text}
              dy={10}
              style={{ fontWeight: 700 }}
            >
              T{podium[i].track}
            </text>
            {lit && (
              <g opacity={L}>
                <line x1={top[0]} y1={top[1] - 6} x2={top[0]} y2={top[1] - 40 + bob} stroke={tone.hi} />
                <polygon
                  points={pts([[top[0], top[1] - 62 + bob], [top[0] + 11, top[1] - 51 + bob], [top[0], top[1] - 40 + bob], [top[0] - 11, top[1] - 51 + bob]])}
                  fill={tone.plate}
                  stroke={tone.hi}
                />
                <line x1={top[0] - 11} y1={top[1] - 51 + bob} x2={top[0] + 11} y2={top[1] - 51 + bob} stroke={tone.hi} />
              </g>
            )}
          </g>
        );
      })}
    </HairFigure>
  );
}
