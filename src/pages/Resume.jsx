import { Link } from "react-router-dom";
import {
  profile,
  education,
  experience,
  certifications,
  publications,
  skills,
} from "../data";
import Reveal from "../components/Reveal";
import useDocumentTitle from "../components/useDocumentTitle";

const PDF_URL = "/Md_Ashik_Uz_Zaman_Resume.pdf";
const visibleExperience = experience.filter((item) => !item.hidden);

export default function Resume() {
  useDocumentTitle("Resume");

  return (
    <>
      <Reveal>
        <p className="section-label">Resume</p>
        <h1 className="section-title">Curriculum Vitae</h1>
        <p className="lede">
          The most recent version of my CV; the same one I'm sending out right
          now.
        </p>

        <div className="resume-actions">
          <a
            href={PDF_URL}
            download="MdAshikUzZaman.pdf"
            className="resume-download"
          >
            ↓ Download PDF
          </a>
          <a
            href={PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="resume-open"
          >
            ↗ Open PDF in New Tab
          </a>
        </div>
      </Reveal>

      <Reveal delay={120} className="resume-frame">
        <object
          data={PDF_URL}
          type="application/pdf"
          className="resume-embed"
          aria-label={`Curriculum Vitae PDF — ${profile.name}`}
        >
          <div className="resume-fallback">
            <p className="resume-fallback-title">
              Inline PDF preview is unavailable in this browser.
            </p>
            <p className="resume-fallback-note">
              You can open the full 2-page CV in a new tab, download the PDF, or
              read the structured overview below.
            </p>
            <div className="resume-actions">
              <a
                href={PDF_URL}
                download="MdAshikUzZaman.pdf"
                className="resume-download"
              >
                ↓ Download PDF
              </a>
              <a
                href={PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="resume-open"
              >
                ↗ Open PDF in New Tab
              </a>
            </div>
          </div>
        </object>
      </Reveal>

      <Reveal delay={180} as="section" className="section resume-summary">
        <h2 className="section-label">Quick Overview</h2>
        <div className="section-divider" />

        <div className="resume-summary-grid">
          <div className="resume-summary-card">
            <h3>Education</h3>
            {education.map((edu) => (
              <div className="resume-summary-item" key={edu.institution}>
                <strong>{edu.institution}</strong>
                <span>{edu.credential}</span>
                <span className="resume-summary-meta">
                  {edu.score} · {edu.period}
                </span>
              </div>
            ))}
          </div>

          <div className="resume-summary-card">
            <h3>Experience</h3>
            {visibleExperience.map((exp) => (
              <div className="resume-summary-item" key={`${exp.role}-${exp.org}`}>
                <strong>{exp.role}</strong>
                <span>{exp.org}</span>
                <span className="resume-summary-meta">{exp.period}</span>
              </div>
            ))}
          </div>

          <div className="resume-summary-card">
            <h3>Certifications &amp; Research</h3>
            {certifications.map((cert) => (
              <div className="resume-summary-item" key={cert.title}>
                <strong>{cert.title}</strong>
                <span>{cert.issuer}</span>
                <span className="resume-summary-meta">
                  Issued {cert.issued}
                  {cert.credentialId ? ` · ${cert.credentialId}` : ""}
                </span>
              </div>
            ))}
            <div className="resume-summary-item">
              <strong>{publications.length} Published Papers</strong>
              <span>NSysS '26, DCOSS-IoT 2026, QPAIN 2026, ICCIT 2025</span>
              <Link to="/publications" className="resume-summary-link">
                Browse publications →
              </Link>
            </div>
          </div>

          <div className="resume-summary-card">
            <h3>Core Stack</h3>
            {Object.entries(skills).map(([group, items]) => (
              <div className="resume-summary-item" key={group}>
                <strong>{group}</strong>
                <span className="resume-summary-meta">{items.join(", ")}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </>
  );
}
