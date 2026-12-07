"use client";

import { useState } from "react";

interface Tech {
  name: string;
  short: string;
  kind: string;
  color: string;
}

const inner: Tech[] = [
  { name: "TypeScript", short: "TS", kind: "Language", color: "#3178c6" },
  { name: "JavaScript", short: "JS", kind: "Language", color: "#f0b429" },
  { name: "Java", short: "Jv", kind: "Language", color: "#e76f00" },
  { name: "SQL", short: "SQL", kind: "Language", color: "#0891b2" },
  { name: "Python", short: "Py", kind: "Language", color: "#4b8bbe" },
];
const outer: Tech[] = [
  { name: "React", short: "Re", kind: "Frontend", color: "#22b8e0" },
  { name: "Next.js", short: "Nx", kind: "Frontend", color: "#8b9bb0" },
  { name: "React Native", short: "RN", kind: "Mobile", color: "#2dd4bf" },
  { name: "Node.js", short: "No", kind: "Backend", color: "#5fa04e" },
  { name: "NestJS", short: "Ne", kind: "Backend", color: "#e0234e" },
  { name: "GraphQL", short: "Gq", kind: "API", color: "#e10098" },
  { name: "AWS", short: "AWS", kind: "Cloud & AI", color: "#ff9900" },
];

function Ring({ items, radius, duration, reverse, onActive }: { items: Tech[]; radius: string; duration: number; reverse?: boolean; onActive: (t: Tech | null) => void }) {
  return (
    <div className="orbit-ring" style={{ ["--dur" as string]: `${duration}s`, animationDirection: reverse ? "reverse" : "normal" }}>
      {items.map((t, i) => {
        const a = (360 / items.length) * i;
        return (
          <div key={t.name} className="orbit-slot" style={{ transform: `rotate(${a}deg) translateX(${radius})` }}>
            <div style={{ transform: `rotate(${-a}deg)` }}>
              <div className="orbit-keep" style={{ ["--dur" as string]: `${duration}s`, animationDirection: reverse ? "normal" : "reverse" }}>
                <button
                  type="button"
                  className="orbit-node"
                  style={{ ["--c" as string]: t.color }}
                  aria-label={`${t.name}, ${t.kind}`}
                  onMouseEnter={() => onActive(t)}
                  onMouseLeave={() => onActive(null)}
                  onFocus={() => onActive(t)}
                  onBlur={() => onActive(null)}
                >
                  <span>{t.short}</span>
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Interactive tech orbit: pauses and breathes on hover, names the technology in the hub. */
export function TechOrbit() {
  const [active, setActive] = useState<Tech | null>(null);
  return (
    <div className="orbit" role="group" aria-label="Languages and technologies I work with">
      <div className="orbit-breathe">
        <div className="orbit-glow" aria-hidden />
        <div className="orbit-track orbit-track-inner" aria-hidden />
        <div className="orbit-track orbit-track-outer" aria-hidden />
        <Ring items={inner} radius="var(--r1)" duration={34} onActive={setActive} />
        <Ring items={outer} radius="var(--r2)" duration={52} reverse onActive={setActive} />
        <div className="orbit-hub" aria-live="polite">
          <strong style={active ? { color: active.color } : undefined}>{active ? active.name : "Full-stack"}</strong>
          <small>{active ? active.kind : "hover to explore"}</small>
        </div>
      </div>
    </div>
  );
}
