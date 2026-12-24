import { Link } from "react-router-dom";
import NekoSprite from "./NekoSprite";

/**
 * Shared 404 / missing-resource readout tied to Ashik's ONE Simulator &
 * PRIoTP research. Pairs a mini terminal packet-loss trace with the
 * confused/scratching oneko sprite.
 */
export default function LostPacketTerminal({
  command,
  output,
  headline,
  note,
  ctaTo = "/",
  ctaLabel = "← Back home",
}) {
  return (
    <div className="not-found">
      <h1>404</h1>
      <div className="lost-terminal-wrap">
        <div className="lost-terminal" role="region" aria-label="Missing page diagnostics">
          <div className="terminal-chrome">
            <span className="terminal-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="terminal-title">one-sim · dtn-node-0</span>
            <NekoSprite
              state="scratchSelf"
              intervalMs={360}
              className="lost-cat-sprite"
              label="Confused pixel-art cat pawing near the terminal"
            />
          </div>
          <div className="terminal-body lost-terminal-body">
            <p className="lost-cmd">
              <span className="term-sigil">$</span> {command}
            </p>
            {output.map((line, i) => (
              <p className="lost-line" key={i}>
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>
      <p className="not-found-headline">{headline}</p>
      <p className="not-found-note">{note}</p>
      <Link to={ctaTo} className="hero-link hero-link-primary">
        {ctaLabel}
      </Link>
    </div>
  );
}
