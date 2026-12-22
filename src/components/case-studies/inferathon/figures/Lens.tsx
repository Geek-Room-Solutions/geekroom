"use client";

import { useRef, useState } from "react";
import { HairFigure, approach, arrowKeys, fs, tone, useFigure, useFrame } from "@/components/case-studies/shared/figures/kit";

type El = { x: number; y: number; w: number; h: number; name: string; issue?: string; blocks?: string; kind?: "img" | "input" | "button" | "link" | "icon" };
// A made-up shop page, in tab order. Three elements carry the kind of problem Landmark looks for.
const ELS: El[] = [
  { x: 64, y: 78, w: 64, h: 18, name: "Logo link", kind: "link" },
  { x: 318, y: 78, w: 50, h: 18, name: "Shop link", kind: "link" },
  { x: 380, y: 78, w: 56, h: 18, name: "Help link", kind: "link" },
  { x: 64, y: 116, w: 372, h: 28, name: "Search box", issue: "No label", blocks: "Blocks searching", kind: "input" },
  { x: 64, y: 160, w: 176, h: 126, name: "Product picture", issue: "Description doesn't match", blocks: "Misleads screen readers", kind: "img" },
  { x: 260, y: 160, w: 176, h: 30, name: "Sign in button", kind: "button" },
  { x: 260, y: 204, w: 176, h: 28, name: "Email field", kind: "input" },
  { x: 260, y: 248, w: 64, h: 38, name: "Pay button", issue: "No name", blocks: "Blocks paying", kind: "icon" },
];

/**
 * A page in a browser frame, used the way a keyboard user would: a focus ring tabs through it in order.
 * Where an element would fail someone, it lights and its tag says which task it blocks.
 * The pointer focuses the element it is over.
 */
export default function Lens({ surface = "ink-2" }: { surface?: "ink" | "ink-2" }) {
  const { box, pointer, visible, reduce } = useFigure();
  const ring = useRef({ x: ELS[0].x, y: ELS[0].y, w: ELS[0].w, h: ELS[0].h });
  const [sel, setSel] = useState<number | null>(null);

  const pick = (t: number) => {
    if (sel !== null) return sel;
    const { x, y, inside } = pointer.current;
    if (inside) {
      const hit = ELS.findIndex((e) => x >= e.x - 6 && x <= e.x + e.w + 6 && y >= e.y - 6 && y <= e.y + e.h + 6);
      if (hit >= 0) return hit;
    }
    return reduce ? 7 : Math.floor(t / 1.1) % ELS.length;
  };
  const t = useFrame(visible && !reduce, (dt, now) => {
    const e = ELS[pick(now)];
    const r = ring.current;
    ring.current = { x: approach(r.x, e.x, dt, 12), y: approach(r.y, e.y, dt, 12), w: approach(r.w, e.w, dt, 12), h: approach(r.h, e.h, dt, 12) };
  });
  const p = pick(t);
  const e = ELS[p];
  const r = reduce ? e : ring.current;
  const caption = `Tab ${p + 1} · ${e.name}${e.issue ? ` · ${e.issue} · ${e.blocks}` : " · works with a keyboard and a screen reader"}`;

  return (
    <HairFigure
      box={box}
      surface={surface}
      label="A shop page checked the way a keyboard user moves through it: the search box, a picture and the Pay button fail"
      caption={caption}
      onKeyDown={arrowKeys(ELS.length, sel ?? -1, setSel)}
      onBlur={() => setSel(null)}
      announce={sel !== null}
    >
      {/* browser frame */}
      <rect x={44} y={34} width={412} height={276} rx={10} fill={tone.plate} stroke={tone.edge} />
      <line x1={44} y1={62} x2={456} y2={62} stroke={tone.mid} />
      {[58, 70, 82].map((x) => <circle key={x} cx={x} cy={48} r={3} fill="none" stroke={tone.mid} />)}
      <rect x={100} y={41} width={240} height={14} rx={7} fill="none" stroke={tone.lo} />
      <text x={110} y={51.5} fill={tone.text} style={fs(9)}>shop.example/checkout</text>

      {ELS.map((el, i) => {
        const bad = !!el.issue;
        const on = i === p;
        const stroke = bad && on ? tone.hi : bad ? tone.edge : tone.mid;
        return (
          <g key={el.name}>
            <rect x={el.x} y={el.y} width={el.w} height={el.h} rx={el.kind === "link" ? 3 : 5} fill="none" stroke={stroke} strokeDasharray={bad && !on ? "3 2" : undefined} />
            {el.kind === "link" && <line x1={el.x + 8} y1={el.y + el.h / 2} x2={el.x + el.w - 8} y2={el.y + el.h / 2} stroke={tone.lo} />}
            {el.kind === "input" && <line x1={el.x + 10} y1={el.y + 8} x2={el.x + 10} y2={el.y + el.h - 8} stroke={tone.mid} />}
            {el.kind === "button" && <line x1={el.x + 50} y1={el.y + el.h / 2} x2={el.x + el.w - 50} y2={el.y + el.h / 2} stroke={tone.mid} />}
            {el.kind === "img" && (
              <g stroke={tone.lo} fill="none">
                <polyline points={`${el.x + 14},${el.y + el.h - 16} ${el.x + 60},${el.y + 56} ${el.x + 92},${el.y + 88} ${el.x + 120},${el.y + 64} ${el.x + el.w - 14},${el.y + el.h - 16}`} />
                <circle cx={el.x + el.w - 40} cy={el.y + 30} r={10} />
              </g>
            )}
            {el.kind === "icon" && (
              <g stroke={on ? tone.hi : tone.mid} fill="none">
                <rect x={el.x + 18} y={el.y + 11} width={28} height={17} rx={3} />
                <line x1={el.x + 18} y1={el.y + 17} x2={el.x + 46} y2={el.y + 17} />
              </g>
            )}
          </g>
        );
      })}

      {/* the keyboard focus ring */}
      <rect x={r.x - 5} y={r.y - 5} width={r.w + 10} height={r.h + 10} rx={8} fill="none" stroke={e.issue ? tone.hi : tone.edge} strokeWidth={1.6} />

      {/* the tag under the page */}
      <g>
        <line x1={r.x + r.w / 2} y1={r.y + r.h + 5} x2={r.x + r.w / 2} y2={330} stroke={e.issue ? tone.hi : tone.lo} strokeDasharray={e.issue ? undefined : "2 3"} />
        <rect x={44} y={330} width={412} height={40} rx={8} fill={tone.plate} stroke={e.issue ? tone.hi : tone.mid} />
        <text x={60} y={347} fill={e.issue ? tone.hiText : tone.text} style={{ ...fs(12), fontWeight: 700 }}>
          {e.issue ? (e.blocks ?? "").toUpperCase() : "PASSES"}
        </text>
        <text x={60} y={362} fill={tone.text} style={fs(10)}>{e.name}{e.issue ? ` · ${e.issue.toLowerCase()}` : ""}</text>
        <text x={440} y={354} textAnchor="end" fill={tone.text} style={fs(10)}>TAB {String(p + 1).padStart(2, "0")}/{String(ELS.length).padStart(2, "0")}</text>
      </g>
    </HairFigure>
  );
}
