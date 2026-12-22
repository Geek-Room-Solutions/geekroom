"use client";

import { useRef, useState } from "react";
import { HairFigure, IsoBox, approach, arrowKeys, clamp, fs, iso, tone, useFigure, useFrame } from "@/components/case-studies/shared/figures/kit";
import { support } from "@/data/inferathon";

const O: [number, number] = [250, 318];
const S = 46; // column footprint
// Columns sit on the line x = -y, so they read left to right across the plate.
const AS = [-105, -35, 35, 105];
const XS = AS.map((a) => a - S / 2);
const YS = AS.map((a) => -a - S / 2);
const UNIT = 250; // dollars per layer
const LAYER = 7;

/**
 * One column of stacked layers per line of support, each layer worth $250, so the heights compare honestly.
 * When the figure comes on screen the columns fill one after another; then the lit column steps round.
 * The pointer picks the column it is over.
 */
export default function Credits({ surface = "ink-2" }: { surface?: "ink" | "ink-2" }) {
  const { box, pointer, visible, reduce } = useFigure();
  const fill = useRef(XS.map(() => 0));
  const [sel, setSel] = useState<number | null>(null);

  const pick = (t: number) => {
    if (sel !== null) return sel;
    if (pointer.current.inside) {
      let best = 0, dd = Infinity;
      XS.forEach((x, i) => { const [sx] = iso(x + S / 2, YS[i] + S / 2, 0, ...O); const v = Math.abs(sx - pointer.current.x); if (v < dd) { dd = v; best = i; } });
      return best;
    }
    return reduce ? 0 : Math.floor(Math.max(0, t - 2) / 2.4) % XS.length;
  };
  const t = useFrame(visible && !reduce, (dt, now) => {
    fill.current = fill.current.map((v, i) => approach(v, clamp((now - i * 0.35) / 1.2), dt, 6));
  });
  const p = pick(t);
  const s = support[p];

  return (
    <HairFigure
      box={box}
      surface={surface}
      label={`Four columns of credit and prize money: ${support.map((x) => `$${x.value.toLocaleString("en-US")} ${x.label}`).join(", ")}`}
      caption={`$${s.value.toLocaleString("en-US")} · ${s.label} · ${s.who}`}
      onKeyDown={arrowKeys(XS.length, sel ?? -1, setSel)}
      onBlur={() => setSel(null)}
      announce={sel !== null}
    >
      {XS.map((x, i) => {
        const n = support[i].value / UNIT;
        const shown = reduce ? n : Math.round(fill.current[i] * n);
        const lit = i === p;
        const top = iso(x + S / 2, YS[i] + S / 2, n * LAYER + 22, ...O);
        return (
          <g key={i}>
            <IsoBox x={x - 8} y={YS[i] - 8} z={-3} w={S + 16} d={S + 16} h={2} faint o={O} />
            {Array.from({ length: shown }, (_, k) => (
              <IsoBox key={k} x={x} y={YS[i]} z={k * LAYER} w={S} d={S} h={LAYER - 1} lit={lit && k === shown - 1} faint={!lit} o={O} />
            ))}
            <line x1={top[0]} y1={top[1] + 2} x2={top[0]} y2={top[1] + 10} stroke={lit ? tone.hi : tone.lo} />
            <text x={top[0]} y={top[1] - 4} textAnchor="middle" fill={lit ? tone.hiText : tone.text} style={{ ...fs(lit ? 15 : 12), fontWeight: lit ? 700 : 500 }}>
              ${(support[i].value / 1000).toLocaleString("en-US", { maximumFractionDigits: 1 })}k
            </text>
          </g>
        );
      })}
      <text x={24} y={384} fill={tone.text} style={fs(10)}>ONE LAYER = $250</text>
    </HairFigure>
  );
}
