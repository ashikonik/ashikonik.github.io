import NekoSprite from "./NekoSprite";

export default function Loading() {
  return (
    <div className="loading" role="status" aria-live="polite">
      <div className="loading-panel">
        <div className="loading-cat-row">
          <NekoSprite state="sleeping" intervalMs={520} />
          <span className="loading-prompt">
            <span className="term-sigil">$</span> sim --route fetch
          </span>
        </div>
        <div className="loading-bar-track" aria-hidden="true">
          <span className="loading-bar-fill" />
        </div>
        <p className="loading-caption">
          Routing packet through Dhaka DTN map…
        </p>
      </div>
    </div>
  );
}
