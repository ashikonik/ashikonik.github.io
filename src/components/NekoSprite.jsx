import { useEffect, useState } from "react";

/**
 * Sprite coordinate map from oneko.js (https://github.com/adryd325/oneko.js)
 * Copyright (c) 2022 adryd — MIT License (see src/assets/oneko-LICENSE.txt).
 *
 * Asset: /assets/oneko-ashik.png (256x128px, 8x4 grid of 32x32px frames),
 * recolored from upstream oneko.gif to match the site palette
 * (navy #1b2a4a outlines, cream #fcfbf7 body, copper #b85a3e calico patches,
 * teal #2a9d8f collar mark).
 */
export const SPRITE_SHEET_URL = "/assets/oneko-ashik.png";

export const SPRITE_SETS = {
  idle: [[-3, -3]],
  alert: [[-7, -3]],
  scratchSelf: [
    [-5, 0],
    [-6, 0],
    [-7, 0],
  ],
  scratchWallN: [
    [0, 0],
    [0, -1],
  ],
  scratchWallS: [
    [-7, -1],
    [-6, -2],
  ],
  scratchWallE: [
    [-2, -2],
    [-2, -3],
  ],
  scratchWallW: [
    [-4, 0],
    [-4, -1],
  ],
  tired: [[-3, -2]],
  sleeping: [
    [-2, 0],
    [-2, -1],
  ],
  N: [
    [-1, -2],
    [-1, -3],
  ],
  NE: [
    [0, -2],
    [0, -3],
  ],
  E: [
    [-3, 0],
    [-3, -1],
  ],
  SE: [
    [-5, -1],
    [-5, -2],
  ],
  S: [
    [-6, -3],
    [-7, -2],
  ],
  SW: [
    [-5, -3],
    [-6, -1],
  ],
  W: [
    [-4, -2],
    [-4, -3],
  ],
  NW: [
    [-1, 0],
    [-1, -1],
  ],
};

export function spriteBgPosition(state = "idle", frame = 0, tileSize = 32) {
  const frames = SPRITE_SETS[state] || SPRITE_SETS.idle;
  const [col, row] = frames[frame % frames.length];
  return `${col * tileSize}px ${row * tileSize}px`;
}

/**
 * Reusable pixel-art cat sprite backed by the palette-matched oneko sheet.
 * Freezes cleanly on frame 0 when `prefers-reduced-motion: reduce` is active.
 */
export default function NekoSprite({
  state = "idle",
  intervalMs = 450,
  scale = 1,
  className = "",
  label = "",
}) {
  const [frame, setFrame] = useState(0);
  const frames = SPRITE_SETS[state] || SPRITE_SETS.idle;

  useEffect(() => {
    setFrame(0);
    if (frames.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => {
      setFrame((prev) => (prev + 1) % frames.length);
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [state, frames.length, intervalMs]);

  const style = {
    backgroundPosition: spriteBgPosition(state, frame),
    transform: scale !== 1 ? `scale(${scale})` : undefined,
    transformOrigin: "center bottom",
  };

  return (
    <span
      className={`neko-sprite ${className}`.trim()}
      style={style}
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
    />
  );
}
