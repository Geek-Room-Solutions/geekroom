"use client";

import { useState } from "react";
import { HairFigure, IsoBox, arrowKeys, clamp, fs, smooth, tone, useFigure, useFrame } from "@/components/case-studies/shared/figures/kit";
import { tailorcut } from "@/data/inferathon";

// Illustrative levels for the meter. The thresholds are Tailorcut's own; the third case falls short on purpose,
// to show the other outcome: the code is left alone.
const LEVEL = [0.97, 0.98, 0.84, 0.9];
const CODE = ["def answer(q):", "  docs = search(q)", "  label = llm(", "    \"pick a topic\", q)", "  if label == \"refund\":", "    return refund(q)", "  return reply(docs)"];
const CALL = 2;
const GATE = { x: 262, top: 112, bottom: 300 };
const BIG: [number, number] = [404, 150];
const SMALL: [number, number] = [404, 312];
const PERIOD = 3.4;

/**
 * A call site in some code, a gate with an agreement meter, and two models: a large one and a small SIE
 * specialist. Each case fills the meter; past the bar the call is rerouted to the small model, short of it
 * the call stays where it was. The pointer's height, or the arrow keys, pick the case.
 */
export default function Swap({ surface = "ink-2" }: { surface?: "ink" | "ink-2" }) {
  const { box, pointer, visible, reduce } = useFigure();
  const [sel, setSel] = useState<number | null>(null);
  const t = useFrame(visible && !reduce, () => {});

  const n = tailorcut.gates.length;
  const auto = Math.floor(t / PERIOD) % n;
  const fromPointer = pointer.current.inside ? clamp(Math.floor(((pointer.current.y - 40) / 320) * n), 0, n - 1) : null;
  const p = sel ?? fromPointer ?? (reduce ? 0 : auto);
  const g = tailorcut.gates[p];
  const ph = reduce || sel !== null || fromPointer !== null ? 1 : (t % PERIOD) / PERIOD;
  const level = LEVEL[p] * smooth(clamp(ph / 0.45));
  const decided = ph > 0.5;
  const pass = LEVEL[p] * 100 >= g.bar;
  const toSmall = decided && pass;
  const H = GATE.bottom - GATE.top;
  // the meter shows 50–100%, where every bar sits
  const yOf = (v: number) => GATE.bottom - clamp((v - 0.5) / 0.5) * H;
  const lineY = 70 + CALL * 24;

  const caption = `${g.kind} · needs ${g.bar}% · ${decided ? (pass ? "swap proposed as a pull request, with evidence" : "fell short, code left alone with the reason") : "testing on held-out samples"}`;
  const route = (to: [number, number]) => `M${GATE.x + 24},${yOf(level)} C${GATE.x + 70},${yOf(level)} ${to[0] - 90},${to[1]} ${to[0] - 58},${to[1]}`;

  return (
    <HairFigure
      box={box}
      surface={surface}
      label="Tailorcut tests a model call against a bar and moves it to a small SIE model only if it passes"
      caption={caption}
      onKeyDown={arrowKeys(n, sel ?? -1, setSel)}
      onBlur={() => setSel(null)}
      announce={sel !== null}
    >
      {/* the code */}
      <rect x={24} y={40} width={200} height={208} rx={8} fill={tone.plate} stroke={tone.edge} />
      {CODE.map((c, i) => (
        <g key={i}>
          <text x={36} y={70 + i * 24 + 4} fill={i === CALL || i === CALL + 1 ? tone.hiText : tone.text} style={{ fontSize: 10.5, fontFamily: "var(--font-jetbrains), monospace" }}>{c}</text>
        </g>
      ))}
      <rect x={30} y={lineY - 12} width={188} height={42} rx={5} fill="none" stroke={tone.hi} strokeDasharray="3 2" />

      {/* code to gate */}
      <path d={`M218,${lineY + 8} C245,${lineY + 8} 240,${yOf(level)} ${GATE.x},${yOf(level)}`} fill="none" stroke={tone.mid} />

      {/* the gate */}
      <rect x={GATE.x} y={GATE.top} width={20} height={H} rx={4} fill={tone.plate} stroke={tone.edge} />
      <rect x={GATE.x + 4} y={yOf(level)} width={12} height={Math.max(0, GATE.bottom - yOf(level) - 4)} rx={2} fill={pass || !decided ? tone.hi : tone.mid} stroke="none" opacity={0.85} />
      <line x1={GATE.x - 8} y1={yOf(g.bar / 100)} x2={GATE.x + 28} y2={yOf(g.bar / 100)} stroke={tone.edge} strokeWidth={1.4} />
      <text x={GATE.x - 12} y={yOf(g.bar / 100) + 4} textAnchor="end" fill={tone.text} style={fs(10)}>{g.bar}%</text>
      <text x={GATE.x + 10} y={GATE.bottom + 18} textAnchor="middle" fill={tone.text} style={fs(10)}>GATE</text>

      {/* the cases */}
      {tailorcut.gates.map((c, i) => (
        <text key={c.kind} x={24} y={286 + i * 22} fill={i === p ? tone.hiText : tone.text} style={{ ...fs(11), fontWeight: i === p ? 700 : 400 }}>
          {i === p ? "› " : "  "}{c.kind.toUpperCase()}
        </text>
      ))}

      {/* routes */}
      <path d={route(BIG)} fill="none" stroke={decided && !pass ? tone.edge : tone.lo} strokeDasharray={decided && !pass ? undefined : "2 3"} />
      <path d={route(SMALL)} fill="none" stroke={toSmall ? tone.hi : tone.lo} strokeDasharray={toSmall ? undefined : "2 3"} />
      {!reduce && decided && Array.from({ length: 4 }, (_, k) => {
        const s = ((t * 1.2 + k / 4) % 1);
        const to = toSmall ? SMALL : BIG;
        const x0 = GATE.x + 24, y0 = yOf(level), x1 = to[0] - 58, y1 = to[1];
        const x = x0 + (x1 - x0) * s, y = y0 + (y1 - y0) * smooth(s);
        return <circle key={k} cx={x} cy={y} r={2.2} fill={toSmall ? tone.hi : tone.edge} stroke="none" />;
      })}

      {/* the two models */}
      <IsoBox x={-40} y={-40} w={80} d={80} h={64} o={BIG} faint={toSmall} lit={decided && !pass} />
      <text x={BIG[0]} y={BIG[1] - 112} textAnchor="middle" fill={tone.text} style={fs(10)}>LARGE MODEL</text>
      <IsoBox x={-22} y={-22} w={44} d={44} h={30} o={SMALL} lit={toSmall} />
      <text x={SMALL[0]} y={SMALL[1] - 62} textAnchor="middle" fill={toSmall ? tone.hiText : tone.text} style={{ ...fs(10), fontWeight: toSmall ? 700 : 400 }}>SIE SPECIALIST</text>
    </HairFigure>
  );
}
