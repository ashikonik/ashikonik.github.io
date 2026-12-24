import { useEffect, useRef, useState } from "react";
import { SPRITE_SHEET_URL, spriteBgPosition } from "./NekoSprite";

/**
 * Adapted from oneko.js (https://github.com/adryd325/oneko.js)
 * Copyright (c) 2022 adryd — MIT License (full text: src/assets/oneko-LICENSE.txt).
 *
 * Interactive portfolio companion backed by the real MIT sprite sheet,
 * recolored to the portfolio palette at /assets/oneko-ashik.png.
 *
 * Features:
 * - Follows cursor gently, or wanders autonomously to slack off (stroll,
 *   scratch walls, groom, stretch, curl up to nap).
 * - Multiple hover reactions with expressive ASCII face bubbles.
 * - Multiple click actions: zoomies sprint, dramatic flop/nap, brisk
 *   grooming, chirp + hop, and an annoyed scurry on rapid boops (3+ clicks).
 * - Reacts to `neko:watch` (card/terminal hover) and `neko:celebrate` (Konami).
 * - Dismissible corner paw-print toggle persisted in localStorage.
 * - Respects prefers-reduced-motion (static sitting pose, no roaming) and
 *   hides cleanly on <= 640px / coarse-pointer devices.
 */
const STORAGE_KEY = "portfolio:cat-enabled";
const BASE_SPEED = 10;
const SPRINT_SPEED = 18;
const WANDER_SPEED = 6.5;
const TICK_MS = 100;

const HOVER_REACTIONS = [
  { face: "(=^.^=)", text: "purr…", sprite: "scratchSelf", ticks: 10 },
  { face: "(-_-) zZ", text: "5 more min", sprite: "tired", ticks: 10 },
  { face: "(o.o)!", text: "packet?", sprite: "alert", ticks: 8 },
  { face: "(=^-ω-^=)", text: "grooming", sprite: "scratchSelf", ticks: 10 },
  { face: "(¬_¬)", text: "still reading?", sprite: "idle", ticks: 9 },
];

const SLACK_NOTES = [
  { face: "(-_-)", text: "slacking off" },
  { face: "(^._.^)", text: "patrolling" },
  { face: "(-_-) zZ", text: "nap o'clock" },
  { face: "(·_·)", text: "checking edges" },
];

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
  const [hopping, setHopping] = useState(false);
  const [bubble, setBubble] = useState(null); // { face, text, flipX }

  const wrapRef = useRef(null);
  const spriteRef = useRef(null);
  const apiRef = useRef(null);
  const bubbleTimerRef = useRef(null);
  const hoverIdxRef = useRef(0);
  const clickIdxRef = useRef(0);
  const clickTimesRef = useRef([]);

  const showBubble = (face, text, ms = 1800) => {
    const el = wrapRef.current;
    let flipX = false;
    if (el) {
      const rect = el.getBoundingClientRect();
      flipX = rect.left > window.innerWidth - 150;
    }
    setBubble({ face, text, flipX });
    if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
    bubbleTimerRef.current = window.setTimeout(() => setBubble(null), ms);
  };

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
      if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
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
      setHopping(true);
      showBubble("(^o^)/", "0% packet loss!", 2200);
      window.setTimeout(() => setHopping(false), 480);
      window.setTimeout(() => setCelebrating(false), 850);
    };
    window.addEventListener("neko:celebrate", onCelebrate);
    return () => window.removeEventListener("neko:celebrate", onCelebrate);
  }, []);

  useEffect(() => {
    if (!enabled || isMobile) return;
    const wrap = wrapRef.current;
    const sprite = spriteRef.current;
    if (!wrap || !sprite) return;

    const setSprite = (name, f = 0) => {
      sprite.style.backgroundPosition = spriteBgPosition(name, f);
    };

    // Static sitting pose tucked beside the corner toggle for reduced motion.
    if (reducedMotion) {
      const x = Math.max(16, window.innerWidth - 78);
      const y = Math.max(16, window.innerHeight - 34);
      wrap.style.transform = `translate3d(${x - 16}px, ${y - 16}px, 0)`;
      setSprite("idle", 0);
      apiRef.current = {
        hover() {
          const r = HOVER_REACTIONS[hoverIdxRef.current++ % HOVER_REACTIONS.length];
          showBubble(r.face, r.text, 1600);
        },
        click() {
          const r = HOVER_REACTIONS[hoverIdxRef.current++ % HOVER_REACTIONS.length];
          showBubble(r.face, r.text, 1800);
        },
      };
      return () => {
        apiRef.current = null;
      };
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
    let forcedAnim = null; // { sprite, ticks, frame }
    let wanderTarget = null; // { x, y, speed }
    let lastMouseMoveAt = Date.now();
    let cooldownMouseFollowUntil = 0;

    const applyPos = () => {
      wrap.style.transform = `translate3d(${Math.round(nekoPosX - 16)}px, ${Math.round(
        nekoPosY - 16
      )}px, 0)`;
    };

    setSprite("idle", 0);
    applyPos();

    const pickRandomSpot = (awayFromX = null, awayFromY = null) => {
      const padX = 56;
      const padY = 86;
      const maxX = Math.max(padX + 20, window.innerWidth - padX);
      const maxY = Math.max(padY + 20, window.innerHeight - 54);
      for (let i = 0; i < 6; i++) {
        const x = padX + Math.random() * (maxX - padX);
        const y = padY + Math.random() * (maxY - padY);
        if (awayFromX === null || Math.hypot(x - awayFromX, y - awayFromY) > 220) {
          return { x, y };
        }
      }
      return { x: maxX - 30, y: maxY - 10 };
    };

    const resetIdle = () => {
      idleAnimation = null;
      idleAnimationFrame = 0;
    };

    const triggerHop = () => {
      setHopping(false);
      window.requestAnimationFrame(() => {
        setHopping(true);
        window.setTimeout(() => setHopping(false), 480);
      });
    };

    apiRef.current = {
      hover() {
        const reaction = HOVER_REACTIONS[hoverIdxRef.current++ % HOVER_REACTIONS.length];
        forcedAnim = { sprite: reaction.sprite, ticks: reaction.ticks, frame: 0 };
        wanderTarget = null;
        resetIdle();
        showBubble(reaction.face, reaction.text, 1700);
      },
      click() {
        const now = Date.now();
        clickTimesRef.current = clickTimesRef.current.filter((t) => now - t < 1800);
        clickTimesRef.current.push(now);

        // 3+ rapid boops -> annoyed side-eye and scurry away to slack off!
        if (clickTimesRef.current.length >= 3) {
          clickTimesRef.current = [];
          const spot = pickRandomSpot(nekoPosX, nekoPosY);
          wanderTarget = { ...spot, speed: SPRINT_SPEED };
          cooldownMouseFollowUntil = now + 4800;
          forcedAnim = { sprite: "alert", ticks: 3, frame: 0 };
          triggerHop();
          showBubble("(¬_¬)", "boop limit hit!", 2000);
          return;
        }

        const action = clickIdxRef.current++ % 4;
        resetIdle();

        if (action === 0) {
          // Zoomies sprint across screen
          const spot = pickRandomSpot(nekoPosX, nekoPosY);
          wanderTarget = { ...spot, speed: SPRINT_SPEED };
          cooldownMouseFollowUntil = now + 3800;
          forcedAnim = { sprite: "alert", ticks: 2, frame: 0 };
          triggerHop();
          showBubble("(>_<)", "nyoom!", 1700);
        } else if (action === 1) {
          // Dramatic flop / nap
          wanderTarget = null;
          cooldownMouseFollowUntil = now + 6000;
          idleAnimation = "sleeping";
          idleAnimationFrame = 8;
          forcedAnim = null;
          showBubble("(-_-) zZ", "not my deadline", 2100);
        } else if (action === 2) {
          // Brisk grooming / wash face
          wanderTarget = null;
          cooldownMouseFollowUntil = now + 3000;
          forcedAnim = { sprite: "scratchSelf", ticks: 14, frame: 0 };
          showBubble("(=^-ω-^=)", "busy grooming", 1800);
        } else {
          // Playful chirp + hop with dry research quip
          const quips = ["dropping packets", "dhaka.osm OK", "PRIoTP says hi", "no bugs, only naps"];
          const text = quips[Math.floor(Math.random() * quips.length)];
          forcedAnim = { sprite: "alert", ticks: 8, frame: 0 };
          triggerHop();
          showBubble("(^.^)", text, 1900);
        }
      },
    };

    const runIdle = () => {
      idleTime += 1;

      // After ~2.6s still, occasionally slack off: stroll, groom, stretch, or nap
      if (idleTime > 26 && idleAnimation === null && Math.floor(Math.random() * 28) === 0) {
        const roll = Math.random();
        if (roll < 0.34) {
          const spot = pickRandomSpot(nekoPosX, nekoPosY);
          wanderTarget = { ...spot, speed: WANDER_SPEED };
          const note = SLACK_NOTES[Math.floor(Math.random() * 2)];
          showBubble(note.face, note.text, 1600);
          idleTime = 0;
          return;
        }
        const available = ["sleeping", "scratchSelf", "stretch"];
        if (nekoPosX < 40) available.push("scratchWallW");
        if (nekoPosY < 48) available.push("scratchWallN");
        if (nekoPosX > window.innerWidth - 40) available.push("scratchWallE");
        if (nekoPosY > window.innerHeight - 40) available.push("scratchWallS");
        idleAnimation = available[Math.floor(Math.random() * available.length)];
        idleAnimationFrame = 0;
        if (idleAnimation === "sleeping" && Math.random() < 0.5) {
          showBubble("(-_-) zZ", "nap o'clock", 1800);
        }
      }

      switch (idleAnimation) {
        case "sleeping":
          if (idleAnimationFrame < 8) {
            setSprite("tired", 0);
          } else {
            setSprite("sleeping", Math.floor(idleAnimationFrame / 4));
            if (idleAnimationFrame > 110) resetIdle();
          }
          break;
        case "stretch":
          setSprite("tired", 0);
          if (idleAnimationFrame > 14) resetIdle();
          break;
        case "scratchWallN":
        case "scratchWallS":
        case "scratchWallE":
        case "scratchWallW":
        case "scratchSelf":
          setSprite(idleAnimation, idleAnimationFrame);
          if (idleAnimationFrame > 11) resetIdle();
          break;
        default:
          setSprite("idle", 0);
          return;
      }
      idleAnimationFrame += 1;
    };

    const tick = () => {
      frameCount += 1;
      const now = Date.now();

      if (forcedAnim && forcedAnim.ticks > 0) {
        setSprite(forcedAnim.sprite, forcedAnim.frame);
        forcedAnim.frame += 1;
        forcedAnim.ticks -= 1;
        if (forcedAnim.ticks === 0) forcedAnim = null;
        return;
      }

      if (alertTicks > 0) {
        setSprite("alert", 0);
        alertTicks -= 1;
        return;
      }

      if (watchTarget && watchTarget.source === "card" && now > cooldownMouseFollowUntil) {
        setSprite("alert", 0);
        return;
      }

      // Active autonomous stroll / zoomies target takes priority
      let targetX = null;
      let targetY = null;
      let speed = BASE_SPEED;
      let stopDist = 48;

      if (wanderTarget) {
        targetX = wanderTarget.x;
        targetY = wanderTarget.y;
        speed = wanderTarget.speed;
        stopDist = 14;
      } else if (now > cooldownMouseFollowUntil) {
        if (watchTarget) {
          targetX = watchTarget.x;
          targetY = watchTarget.y;
        } else if (hasMoved && now - lastMouseMoveAt < 3200) {
          targetX = mousePosX;
          targetY = mousePosY;
        }
      }

      if (targetX === null || targetY === null) {
        runIdle();
        return;
      }

      const diffX = nekoPosX - targetX;
      const diffY = nekoPosY - targetY;
      const distance = Math.sqrt(diffX ** 2 + diffY ** 2);

      if (distance < speed || distance < stopDist) {
        if (wanderTarget) {
          wanderTarget = null;
          idleTime = 12;
        }
        runIdle();
        return;
      }

      resetIdle();

      if (idleTime > 2 && !wanderTarget) {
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

      nekoPosX -= (diffX / distance) * speed;
      nekoPosY -= (diffY / distance) * speed;

      nekoPosX = Math.min(Math.max(20, nekoPosX), window.innerWidth - 20);
      nekoPosY = Math.min(Math.max(40, nekoPosY), window.innerHeight - 20);
      applyPos();
    };

    const onMouseMove = (e) => {
      hasMoved = true;
      mousePosX = e.clientX;
      mousePosY = e.clientY;
      lastMouseMoveAt = Date.now();
      if (Date.now() > cooldownMouseFollowUntil) {
        wanderTarget = null;
      }
    };

    const onWatch = (e) => {
      if (!e.detail) return;
      watchTarget = e.detail;
      if (e.detail.source === "card" && Date.now() > cooldownMouseFollowUntil) {
        alertTicks = 4;
      }
    };

    const onWatchEnd = () => {
      watchTarget = null;
    };

    const onResize = () => {
      nekoPosX = Math.min(Math.max(20, nekoPosX), window.innerWidth - 20);
      nekoPosY = Math.min(Math.max(40, nekoPosY), window.innerHeight - 20);
      applyPos();
    };

    const onKonami = () => {
      alertTicks = 8;
      wanderTarget = null;
      resetIdle();
    };

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("neko:watch", onWatch);
    window.addEventListener("neko:watch-end", onWatchEnd);
    window.addEventListener("neko:celebrate", onKonami);
    window.addEventListener("resize", onResize);

    const interval = window.setInterval(tick, TICK_MS);
    return () => {
      apiRef.current = null;
      window.clearInterval(interval);
      document.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("neko:watch", onWatch);
      window.removeEventListener("neko:watch-end", onWatchEnd);
      window.removeEventListener("neko:celebrate", onKonami);
      window.removeEventListener("resize", onResize);
    };
  }, [enabled, isMobile, reducedMotion]);

  if (isMobile) return null;

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      apiRef.current?.click();
    }
  };

  return (
    <>
      {enabled && (
        <div
          ref={wrapRef}
          id="oneko"
          data-testid="neko-cat"
          data-reduced={reducedMotion ? "true" : "false"}
          role="button"
          tabIndex={0}
          aria-label="Pet or boop the cat companion"
          title="Hover to pet · click for zoomies, nap, or grooming"
          className={`neko-companion${reducedMotion ? " is-reduced" : ""}${
            celebrating ? " is-celebrating" : ""
          }`}
          onPointerEnter={() => apiRef.current?.hover()}
          onClick={() => apiRef.current?.click()}
          onKeyDown={handleKeyDown}
        >
          {bubble && (
            <span
              className={`neko-bubble${bubble.flipX ? " is-flip-x" : ""}`}
              data-testid="neko-bubble"
              aria-live="polite"
            >
              <strong>{bubble.face}</strong> {bubble.text}
            </span>
          )}
          <span
            ref={spriteRef}
            className={`neko-companion-sprite${hopping ? " is-hopping" : ""}`}
            style={{ backgroundImage: `url(${SPRITE_SHEET_URL})` }}
            aria-hidden="true"
          />
        </div>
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
