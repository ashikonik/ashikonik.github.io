import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  profile,
  projects,
  publications,
  education,
  experience,
  skills,
  certifications,
  activities,
  interests,
} from "../data";
import ProjectCard from "../components/ProjectCard";
import PubRow from "../components/PubRow";
import ProfileTerminal from "../components/ProfileTerminal";
import Reveal from "../components/Reveal";
import useDocumentTitle from "../components/useDocumentTitle";

const STAGGER = ["hero-greeting", "hero-name", "hero-signoff", "hero-tagline"];

const recentPublications = [...publications]
  .sort(
    (a, b) =>
      (b.publishedOrder || Number(b.date)) - (a.publishedOrder || Number(a.date))
  )
  .slice(0, 3);

const visibleExperience = experience.filter((item) => !item.hidden);
const featuredProjects = projects.filter((p) => p.featured);

export default function Home() {
  useDocumentTitle();
  const [photoError, setPhotoError] = useState(false);
  const heroRef = useRef(null);

  // Mark the hero as loaded on mount so the staggered rise transitions fire.
  // Skipped under prefers-reduced-motion (handled by the CSS @media block).
  useEffect(() => {
    const id =
      "requestAnimationFrame" in window
        ? requestAnimationFrame(() => heroRef.current?.classList.add("is-loaded"))
        : setTimeout(() => heroRef.current?.classList.add("is-loaded"), 0);
    return () => {
      if (typeof id === "number") {
        if ("requestAnimationFrame" in window) cancelAnimationFrame(id);
        else clearTimeout(id);
      }
    };
  }, []);

  const researchProjects = projects.filter((p) => p.category === "research");

  return (
    <>
      {/* Hero — animates once on load, above the fold, so it does not use the
          IntersectionObserver reveal that the sections below it use. */}
      <section className="hero" ref={heroRef}>
        <div className="hero-layout">
          <div className="hero-text">
            <p className={`hero-greeting rise ${STAGGER[0]}`}>Hello there.</p>
            <h1 className={`hero-name rise ${STAGGER[1]}`}>{profile.name}</h1>
            <p className={`hero-signoff rise ${STAGGER[2]}`}>
              I'm a CS researcher and developer based in Dhaka. Currently{" "}
              <em>shipping one thing and reading three.</em>
            </p>
            <p className={`hero-tagline rise ${STAGGER[3]}`}>{profile.bio}</p>

            <div
              className="hero-now rise"
              style={{ "--rise-delay": "260ms" }}
              aria-label="What I'm up to right now"
            >
              <span>
                <strong>Now</strong> · Researching context-aware IoT transport
                &amp; building open-source AI/MCP tools
              </span>
            </div>

            <div className="hero-meta rise" style={{ "--rise-delay": "310ms" }}>
              <span>
                <strong>CGPA</strong> {profile.cgpa}
              </span>
              <span className="hero-meta-dot" aria-hidden="true" />
              <span>{profile.expectedGraduation} · Expected</span>
              <span className="hero-meta-dot" aria-hidden="true" />
              <span>{publications.length} IEEE &amp; ACM papers</span>
            </div>

            <div className="hero-links rise" style={{ "--rise-delay": "360ms" }}>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-link"
              >
                GitHub
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-link"
              >
                LinkedIn
              </a>
              <a
                href={profile.links.googleScholar}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-link"
              >
                Google Scholar
              </a>
              <a
                href={profile.links.orcid}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-link"
              >
                ORCID
              </a>
              <a
                href={profile.links.credly}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-link"
              >
                Credly
              </a>
              <Link to="/resume" className="hero-link hero-link-primary">
                View Résumé →
              </Link>
            </div>
          </div>

          {!photoError ? (
            <div className="hero-photo-wrap">
              <img
                src="/profile-photo.jpg"
                alt={profile.name}
                className="hero-photo"
                onError={() => setPhotoError(true)}
              />
            </div>
          ) : (
            <div className="hero-monogram">
              <span>{profile.initials}</span>
            </div>
          )}
        </div>
      </section>

      {/* Everything below the hero reveals intentionally by content type. */}

      <Reveal as="section" variant="lift" className="section profile-terminal-section">
        <ProfileTerminal />
      </Reveal>

      <Reveal as="section" variant="axis" className="section">
        <h2 className="section-label">Experience</h2>
        <div className="section-divider" />
        <div className="timeline">
          {visibleExperience.map((item) => (
            <div className="timeline-item" key={`${item.role}-${item.org}`}>
              <p className="timeline-role">{item.role}</p>
              <p className="timeline-org">
                {item.org}
                {item.location ? ` · ${item.location}` : ""}
              </p>
              <p className="timeline-period">{item.period}</p>
              <ul className="timeline-bullets">
                {item.bullets.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" className="section">
        <h2 className="section-label">Education</h2>
        <div className="section-divider" />
        <div className="edu-grid">
          {education.map((edu) => (
            <div className="edu-card" key={edu.institution}>
              <p className="edu-institution">{edu.institution}</p>
              <p className="edu-credential">{edu.credential}</p>
              <p className="edu-score">{edu.score}</p>
              <p className="edu-period">{edu.period}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" className="section">
        <h2 className="section-label">Skills</h2>
        <div className="section-divider" />
        <div className="skills-grid">
          {Object.entries(skills).map(([category, items]) => (
            <div className="skill-group" key={category}>
              <p className="skill-group-title">{category}</p>
              <div className="skill-tags">
                {items.map((item) => (
                  <span className="skill-tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" className="section">
        <h2 className="section-label">Certifications</h2>
        <div className="section-divider" />
        <div className="cert-grid">
          {certifications.map((cert) => (
            <div className="cert-card" key={cert.title}>
              <p className="cert-issuer">{cert.issuer}</p>
              <p className="cert-title">{cert.title}</p>
              <p className="cert-meta">
                Issued {cert.issued}
                {cert.credentialId ? ` · ID: ${cert.credentialId}` : ""}
                {cert.detail ? ` · ${cert.detail}` : ""}
              </p>
            </div>
          ))}
        </div>
        <p className="section-more">
          <a
            href={profile.links.credly}
            target="_blank"
            rel="noopener noreferrer"
          >
            View all badges &amp; verified credentials on Credly →
          </a>
        </p>
      </Reveal>

      <Reveal as="section" variant="axis" className="section">
        <h2 className="section-label">Activities &amp; Interests</h2>
        <div className="section-divider" />
        <div className="timeline">
          {activities.map((item) => (
            <div className="timeline-item" key={`${item.role}-${item.org}`}>
              <p className="timeline-role">
                {item.role} — {item.org}
              </p>
              <p className="timeline-period">{item.period}</p>
              <ul className="timeline-bullets">
                {item.bullets.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="interests-block">
          <p className="interests-subhead">Research &amp; Focus Areas</p>
          <div className="interests-chips">
            {interests.map((item) => (
              <span className="tech-tag" key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal as="section" variant="lift" className="section">
        <p className="section-label">Projects</p>
        <h2 className="section-title">Featured Work</h2>
        <div className="project-grid">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} maxTags={4} />
          ))}
        </div>
        <p className="section-more">
          <Link to="/projects">
            View all {projects.length} projects ({researchProjects.length}{" "}
            research, {projects.length - researchProjects.length} software) →
          </Link>
        </p>
      </Reveal>

      <Reveal as="section" className="section">
        <p className="section-label">Publications</p>
        <h2 className="section-title">
          {publications.length} Conference Papers
        </h2>
        <p className="section-subtitle">
          Published across 4 venues (NSysS, DCOSS-IoT, QPAIN, ICCIT) · IEEE &amp; ACM
        </p>
        <div className="pub-list">
          {recentPublications.map((pub) => (
            <PubRow pub={pub} key={pub.doi || pub.title} compact />
          ))}
        </div>
        {publications.length > 3 && (
          <p className="section-more">
            <Link to="/publications">View all publications →</Link>
          </p>
        )}
      </Reveal>
    </>
  );
}
