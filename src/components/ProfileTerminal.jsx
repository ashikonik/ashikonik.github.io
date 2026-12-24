import { useRef } from "react";
import { profile, projects, publications } from "../data";

/**
 * Compact "$ cat profile.txt" readout echoing ashikonik/README.md.
 * Every value is derived directly from src/data.js — no duplicated bio copy.
 * Emits `neko:perch` on hover so the cat companion can glance at / settle on
 * the terminal window edge (respecting the "cat on the desk" README motif).
 */
export default function ProfileTerminal() {
  const boxRef = useRef(null);
  const researchCount = projects.filter((p) => p.category === "research").length;
  const softwareCount = projects.length - researchCount;

  const emitPerch = () => {
    const el = boxRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    window.dispatchEvent(
      new CustomEvent("neko:watch", {
        detail: {
          x: rect.right - 36,
          y: rect.top + 8,
          source: "terminal",
        },
      })
    );
  };

  const clearPerch = () => {
    window.dispatchEvent(new CustomEvent("neko:watch-end"));
  };

  const rows = [
    ["Location", profile.location],
    ["Group", profile.researchGroup],
    ["Focus", "IoV (ONE Simulator) · PRIoTP · RAG · MCP"],
    ["Papers", `${publications.length} published IEEE conference papers`],
    [
      "Projects",
      `${projects.length} total (${researchCount} research, ${softwareCount} software)`,
    ],
    ["Grad", `${profile.expectedGraduation} (expected) · CGPA ${profile.cgpa}`],
  ];

  return (
    <div
      ref={boxRef}
      className="profile-terminal"
      onMouseEnter={emitPerch}
      onMouseLeave={clearPerch}
      aria-label="Quick profile summary"
    >
      <div className="terminal-chrome">
        <span className="terminal-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="terminal-title">
          <span className="term-sigil">$</span> cat profile.txt
        </span>
      </div>
      <div className="terminal-body">
        <p className="terminal-header">{profile.name}</p>
        <p className="terminal-rule" aria-hidden="true">
          {"─".repeat(28)}
        </p>
        <dl className="terminal-dl">
          {rows.map(([label, value]) => (
            <div className="terminal-row" key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p className="terminal-comment">
          # note: cat currently sleeping on an annotated PDF
        </p>
      </div>
    </div>
  );
}
