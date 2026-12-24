import { useEffect, useRef, useState } from "react";
import { SPRITE_SHEET_URL, spriteBgPosition } from "./NekoSprite";

/**
 * Adapted from oneko.js (https://github.com/adryd325/oneko.js)
 * Copyright (c) 2022 adryd — MIT License (full text: src/assets/oneko-LICENSE.txt).
 *
 * Uses the real upstream 256x128 sprite sheet (8x4 grid of 32x32px frames),
 * recolored to the portfolio palette at /assets/oneko-ashik.png.
 *
 * Enhancements over upstream:
 * - React lifecycle + live matchMedia listeners for prefers-reduced-motion
 *   and narrow/touch viewports.
 * - Starts calmly in the bottom-right corner rather than (0, 0).
 * - Reacts to `neko:watch` (card/terminal hover) and `neko:celebrate` events.
 * - Dismissible corner paw-print toggle persisted in localStorage.
 * - GPU-composited translate3d movement interpolated over each 100ms tick.
 */
const STORAGE_KEY = "portfolio:cat-enabled";
const NEKO_SPEED = 10;
const TICK_MS = 100;

function readInitialEnabled() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw === null ? true : raw === "true";
  } catch {
    return true;
  }
}

function PawIcon({ muted = false }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      style={{ opacity: muted ? 0.45 : 1 }}
    >
      <circle cx="6.5" cy="9.5" r="2" />
      <circle cx="10.2" cy="6.2" r="2" />
      <circle cx="14.5" cy="6.5" r="2" />
      <circle cx="18" cy="10" r="2" />
      <path d="M12 11.2c-2.9 0-5.4 2.4-5.4 5 0 1.8 1.3 3 2.9 3 1 0 1.8-.4 2.5-.4s1.5.4 2.5.4c1.6 0 2.9-1.2 2.9-3 0-2.6-2.5-5-5.4-5z" />
      {muted && (
        <line
          x1="4"
          y1="20"
          x2="20"
          y2="4"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

export default function NekoCat() {
  const [enabled, setEnabled] = useState(readInitialEnabled);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 640px), (pointer: coarse)").matches
      : false
  );
  const [celebrating, setCelebrating] = useState(false);

  const nekoRef = useRef(null);

  useEffect(() => {
    const rmQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobQuery = window.matchMedia("(max-width: 640px), (pointer: coarse)");

    const onRm = (e) => setReducedMotion(e.matches);
    const onMob = (e) => setIsMobile(e.matches);

    setReducedMotion(rmQuery.matches);
    setIsMobile(mobQuery.matches);

    rmQuery.addEventListener("change", onRm);
    mobQuery.addEventListener("change", onMob);
    return () => {
      rmQuery.removeEventListener("change", onRm);
      mobQuery.removeEventListener("change", onMob);
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, String(enabled));
    } catch {
      // Ignore storage quota/privacy failures.
    }
  }, [enabled]);

  useEffect(() => {
    const onCelebrate = () => {
      setCelebrating(true);
      window.setTimeout(() => setCelebrating(false), 750);
    };
    window.addEventListener("neko:celebrate", onCelebrate);
    return () => window.removeEventListener("neko:celebrate", onCelebrate);
  }, []);

  useEffect(() => {
    if (!enabled || isMobile) return;
    const el = nekoRef.current;
    if (!el) return;

    // Static sitting pose tucked beside the corner toggle for reduced motion.
    if (reducedMotion) {
      const x = Math.max(16, window.innerWidth - 78);
      const y = Math.max(16, window.innerHeight - 34);
      el.style.transform = `translate3d(${x - 16}px, ${y - 16}px, 0)`;
      el.style.backgroundPosition = spriteBgPosition("idle", 0);
      return;
    }

    let nekoPosX = Math.max(32, window.innerWidth - 82);
    let nekoPosY = Math.max(32, window.innerHeight - 36);
    let mousePosX = nekoPosX;
    let mousePosY = nekoPosY;
    let watchTarget = null;
    let hasMoved = false;

    let frameCount = 0;
    let idleTime = 0;
    let idleAnimation = null;
    let idleAnimationFrame = 0;
    let alertTicks = 0;

    const setSprite = (name, f = 0) => {
      el.style.backgroundPosition = spriteBgPosition(name, f);
    };

    const applyPos = () => {
      el.style.transform = `translate3d(${Math.round(nekoPosX - 16)}px, ${Math.round(
        nekoPosY - 16
      )}px, 0)`;
    };

    setSprite("idle", 0);
    applyPos();

    const resetIdleAnimation = () => {
      idleAnimation = null;
      idleAnimationFrame = 0;
    };

    const runIdle = () => {
      idleTime += 1;

      if (idleTime > 25 && idleAnimation === null && Math.floor(Math.random() * 80) === 0) {
        const available = ["sleeping", "scratchSelf"];
        if (nekoPosX < 36) available.push("scratchWallW");
        if (nekoPosY < 36) available.push("scratchWallN");
        if (nekoPosX > window.innerWidth - 36) available.push("scratchWallE");
        if (nekoPosY > window.innerHeight - 36) available.push("scratchWallS");
        idleAnimation = available[Math.floor(Math.random() * available.length)];
      }

      switch (idleAnimation) {
        case "sleeping":
          if (idleAnimationFrame < 8) {
            setSprite("tired", 0);
          } else {
            setSprite("sleeping", Math.floor(idleAnimationFrame / 4));
            if (idleAnimationFrame > 180) resetIdleAnimation();
          }
          break;
        case "scratchWallN":
        case "scratchWallS":
        case "scratchWallE":
        case "scratchWallW":
        case "scratchSelf":
          setSprite(idleAnimation, idleAnimationFrame);
          if (idleAnimationFrame > 9) resetIdleAnimation();
          break;
        default:
          setSprite("idle", 0);
          return;
      }
      idleAnimationFrame += 1;
    };

    const tick = () => {
      frameCount += 1;

      if (alertTicks > 0) {
        setSprite("alert", 0);
        alertTicks -= 1;
        return;
      }

      // On card hover, perk up in place and watch briefly instead of covering text.
      if (watchTarget && watchTarget.source === "card") {
        setSprite("alert", 0);
        return;
      }

      const targetX = watchTarget ? watchTarget.x : mousePosX;
      const targetY = watchTarget ? watchTarget.y : mousePosY;

      if (!hasMoved && !watchTarget) {
        runIdle();
        return;
      }

      const diffX = nekoPosX - targetX;
      const diffY = nekoPosY - targetY;
      const distance = Math.sqrt(diffX ** 2 + diffY ** 2);

      if (distance < NEKO_SPEED || distance < 48) {
        runIdle();
        return;
      }

      idleAnimation = null;
      idleAnimationFrame = 0;

      if (idleTime > 1) {
        setSprite("alert", 0);
        idleTime = Math.min(idleTime, 5) - 1;
        return;
      }

      let direction = "";
      direction += diffY / distance > 0.5 ? "N" : "";
      direction += diffY / distance < -0.5 ? "S" : "";
      direction += diffX / distance > 0.5 ? "W" : "";
      direction += diffX / distance < -0.5 ? "E" : "";
      setSprite(direction || "idle", frameCount);

      nekoPosX -= (diffX / distance) * NEKO_SPEED;
      nekoPosY -= (diffY / distance) * NEKO_SPEED;

      nekoPosX = Math.min(Math.max(20, nekoPosX), window.innerWidth - 20);
      nekoPosY = Math.min(Math.max(20, nekoPosY), window.innerHeight - 20);
      applyPos();
    };

    const onMouseMove = (e) => {
      hasMoved = true;
      mousePosX = e.clientX;
      mousePosY = e.clientY;
    };

    const onWatch = (e) => {
      if (!e.detail) return;
      watchTarget = e.detail;
      if (e.detail.source === "card") {
        alertTicks = 4;
      }
    };

    const onWatchEnd = () => {
      watchTarget = null;
    };

    const onResize = () => {
      nekoPosX = Math.min(Math.max(20, nekoPosX), window.innerWidth - 20);
      nekoPosY = Math.min(Math.max(20, nekoPosY), window.innerHeight - 20);
      applyPos();
    };

    const onKonami = () => {
      alertTicks = 8;
      resetIdleAnimation();
    };

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("neko:watch", onWatch);
    window.addEventListener("neko:watch-end", onWatchEnd);
    window.addEventListener("neko:celebrate", onKonami);
    window.addEventListener("resize", onResize);

    const interval = window.setInterval(tick, TICK_MS);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("neko:watch", onWatch);
      window.removeEventListener("neko:watch-end", onWatchEnd);
      window.removeEventListener("neko:celebrate", onKonami);
      window.removeEventListener("resize", onResize);
    };
  }, [enabled, isMobile, reducedMotion]);

  if (isMobile) return null;

  return (
    <>
      {enabled && (
        <div
          ref={nekoRef}
          id="oneko"
          data-testid="neko-cat"
          data-reduced={reducedMotion ? "true" : "false"}
          className={`neko-companion${reducedMotion ? " is-reduced" : ""}${
            celebrating ? " is-celebrating" : ""
          }`}
          style={{ backgroundImage: `url(${SPRITE_SHEET_URL})` }}
          aria-hidden="true"
        />
      )}
      <button
        type="button"
        className={`neko-toggle${enabled ? "" : " is-off"}`}
        onClick={() => setEnabled((v) => !v)}
        aria-pressed={enabled}
        aria-label={enabled ? "Hide cat companion" : "Show cat companion"}
        title={enabled ? "Hide cat companion" : "Show cat companion"}
      >
        <PawIcon muted={!enabled} />
      </button>
    </>
  );
}
