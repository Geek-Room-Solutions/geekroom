"use client";

import { useRef, useState } from "react";
import { HairFigure, IsoBox, approach, arrowKeys, fs, iso, tone, useFigure, useFrame } from "@/components/case-studies/shared/figures/kit";
import { brief } from "@/data/inferathon";

const O: [number, number] = [250, 236];
const AGENTS = [128, 204, 280];
const JOBS = [112, 172, 232, 292];
// Where the wires meet the engine: its left and right faces, at mid height.
const IN = iso(-46, 46, 34, ...O);
const OUT = iso(46, -46, 34, ...O);

type P = [number, number];
const quad = (a: P, c: P, b: P, t: number): P => [
  (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0],
  (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1],
];
const d = (a: P, c: P, b: P) => `M${a[0]},${a[1]} Q${c[0]},${c[1]} ${b[0]},${b[1]}`;

/**
 * Agents on the left send calls into one engine block, and each call leaves by one of SIE's four jobs on the
 * right. On its own the lit job steps round; the pointer's height picks one.
 */
export default function Engine({ surface = "ink-2" }: { surface?: "ink" | "ink-2" }) {
  const { box, pointer, visible, reduce } = useFigure();
  const glow = useRef(JOBS.map(() => 0));
  const [sel, setSel] = useState<number | null>(null);

  const pick = (t: number) => {
    if (sel !== null) return sel;
    if (pointer.current.inside && pointer.current.x > 250) {
      let best = 0, dd = Infinity;
      JOBS.forEach((y, i) => { const v = Math.abs(y - pointer.current.y); if (v < dd) { dd = v; best = i; } });
      return best;
    }
    return reduce ? 0 : Math.floor(t / 2.2) % JOBS.length;
  };
  const t = useFrame(visible && !reduce, (dt, now) => {
    const p = pick(now);
    glow.current = glow.current.map((v, i) => approach(v, p === i ? 1 : 0, dt, 8));
  });
  const p = pick(t);
  const job = brief.jobs[p];

  const inWires = AGENTS.map((y) => ({ a: [112, y] as P, c: [170, y] as P, b: IN as P }));
  const outWires = JOBS.map((y) => ({ a: OUT as P, c: [350, y] as P, b: [384, y] as P }));

  return (
    <HairFigure
      box={box}
      surface={surface}
      label="Agents send calls into SIE, which answers through four jobs: encode, score, extract and generate"
      caption={`${job.call} · ${job.text}`}
      onKeyDown={arrowKeys(JOBS.length, sel ?? -1, setSel)}
      onBlur={() => setSel(null)}
      announce={sel !== null}
    >
      {/* agents */}
      {AGENTS.map((y, i) => (
        <g key={`a${i}`}>
          <rect x={40} y={y - 16} width={72} height={32} rx={6} fill={tone.plate} stroke={tone.edge} />
          <circle cx={54} cy={y} r={4} fill="none" stroke={tone.mid} />
          <line x1={64} y1={y - 4} x2={100} y2={y - 4} stroke={tone.mid} />
          <line x1={64} y1={y + 5} x2={88} y2={y + 5} stroke={tone.lo} />
        </g>
      ))}
      <text x={40} y={96} fill={tone.text} style={fs(11)}>AGENTS</text>

      {inWires.map((w, i) => <path key={`iw${i}`} d={d(w.a, w.c, w.b)} fill="none" stroke={tone.lo} />)}
      {outWires.map((w, i) => (
        <path key={`ow${i}`} d={d(w.a, w.c, w.b)} fill="none" stroke={i === p ? tone.hi : tone.lo} strokeDasharray={i === p ? undefined : "2 3"} />
      ))}

      {/* calls travelling in, then out by the lit job */}
      {!reduce && Array.from({ length: 9 }, (_, k) => {
        const ph = ((t * 0.42 + k / 9) % 1);
        const w = inWires[k % 3];
        const [x, y] = ph < 0.5 ? quad(w.a, w.c, w.b, ph * 2) : quad(outWires[p].a, outWires[p].c, outWires[p].b, (ph - 0.5) * 2);
        return <circle key={k} cx={x} cy={y} r={ph < 0.5 ? 1.8 : 2.4} fill={ph < 0.5 ? tone.edge : tone.hi} stroke="none" />;
      })}

      {/* the engine, with a floor plate */}
      <IsoBox x={-58} y={-58} z={-6} w={116} d={116} h={6} faint o={O} />
      <IsoBox x={-46} y={-46} w={92} d={92} h={68} lit o={O} />
      {[18, 34, 50].map((z) => {
        const a = iso(-46, 46, z, ...O), b = iso(46, 46, z, ...O);
        return <line key={z} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={tone.lo} />;
      })}
      {(() => { const [x, y] = iso(0, 0, 68, ...O); return <text x={x} y={y + 4} textAnchor="middle" fill={tone.hiText} style={{ ...fs(13), fontWeight: 700 }}>SIE</text>; })()}

      {/* the four jobs */}
      {JOBS.map((y, i) => {
        const g = reduce ? (i === p ? 1 : 0) : glow.current[i];
        const lit = i === p;
        return (
          <g key={`j${i}`}>
            <circle cx={390} cy={y} r={5 + g * 2} fill={lit ? tone.hi : tone.plate} stroke={lit ? tone.hi : tone.edge} />
            <text x={404} y={y + 4} fill={lit ? tone.hiText : tone.text} style={{ ...fs(12), fontWeight: lit ? 700 : 400 }}>{brief.jobs[i].name.toUpperCase()}</text>
          </g>
        );
      })}
    </HairFigure>
  );
}
