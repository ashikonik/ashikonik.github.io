import { useRef } from "react";
import { Link } from "react-router-dom";

const MAX_TILT_DEG = 3.5;

/**
 * One project card, used by both the Home "Featured Work" section (4 tags) and
 * the Projects grid (5 tags). Fine-pointer hover applies a restrained,
 * spring-settled 3D tilt (<= 3.5deg) and nudges the cat companion to glance
 * toward the hovered card via `neko:watch`.
 */
export default function ProjectCard({ project, maxTags = 5 }) {
  const cardRef = useRef(null);
  const shown = project.tech.slice(0, maxTags);
  const overflow = project.tech.length - maxTags;

  const canTilt = () =>
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const emitWatch = () => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    window.dispatchEvent(
      new CustomEvent("neko:watch", {
        detail: {
          x: rect.left + rect.width / 2,
          y: rect.top + 18,
          source: "card",
        },
      })
    );
  };

  const handlePointerMove = (e) => {
    if (!canTilt()) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const rotY = (px * 2 * MAX_TILT_DEG).toFixed(2);
    const rotX = (-py * 2 * MAX_TILT_DEG).toFixed(2);
    el.style.setProperty("--tilt-x", `${rotX}deg`);
    el.style.setProperty("--tilt-y", `${rotY}deg`);
    el.classList.add("is-tilting");
  };

  const handlePointerEnter = () => {
    emitWatch();
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (el) {
      el.style.removeProperty("--tilt-x");
      el.style.removeProperty("--tilt-y");
      el.classList.remove("is-tilting");
    }
    window.dispatchEvent(new CustomEvent("neko:watch-end"));
  };

  return (
    <Link
      ref={cardRef}
      to={`/projects/${project.slug}`}
      className={`project-card ${project.category}`}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onFocus={emitWatch}
      onBlur={handlePointerLeave}
    >
      <span className="project-card-arrow" aria-hidden="true">
        ↗
      </span>
      <div className="project-card-meta">
        <span className="project-card-badge">{project.category}</span>
        <span className="project-card-year">{project.year}</span>
      </div>
      <h3 className="project-card-title">{project.title}</h3>
      <p className="project-card-summary">{project.summary}</p>
      <div className="project-card-tech">
        {shown.map((t) => (
          <span className="tech-tag" key={t}>
            {t}
          </span>
        ))}
        {overflow > 0 && <span className="tech-tag">+{overflow}</span>}
      </div>
    </Link>
  );
}
