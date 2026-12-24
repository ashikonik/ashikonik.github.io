import { useState } from "react";

function makeBibTeX(pub) {
  const venueSlug = pub.conference?.includes("NSysS")
    ? "nsyss"
    : pub.conference?.includes("DCOSS")
      ? "dcossiot"
      : pub.conference?.includes("QPAIN")
        ? "qpain"
        : pub.conference?.includes("ICCIT")
          ? "iccit"
          : (pub.venue || "paper").toLowerCase();
  const key = `ashik${pub.date}${venueSlug}`;
  const authorLine = pub.authors?.length
    ? pub.authors.join(" and ")
    : "Md Ashik Uz Zaman";
  const lines = [
    `@inproceedings{${key},`,
    `  author    = {${authorLine}},`,
    `  title     = {${pub.title}},`,
    `  booktitle = {${pub.conference}},`,
    `  year      = {${pub.date}},`,
  ];
  if (pub.pages) lines.push(`  pages     = {${pub.pages}},`);
  if (pub.venue) lines.push(`  publisher = {${pub.venue}},`);
  if (pub.doi) lines.push(`  doi       = {${pub.doi}},`);
  if (pub.link) lines.push(`  url       = {${pub.link}}`);
  lines.push("}");
  return lines.join("\n");
}

/**
 * One publication row, used on both the Publications page and the Home preview.
 * - `compact`: uses `shortConference` and keeps the right rail concise.
 * - Full rows on /publications include a one-click Copy BibTeX action.
 */
export default function PubRow({ pub, compact = false }) {
  const [copied, setCopied] = useState(false);

  const venueCode = pub.conference?.includes("NSysS")
    ? "NSysS"
    : pub.conference?.includes("DCOSS")
      ? "DCOSS-IoT"
      : pub.conference?.includes("ICCIT")
        ? "ICCIT"
        : pub.conference?.includes("QPAIN")
          ? "QPAIN"
          : pub.venue || "Paper";

  const publisherLabel = pub.venue ? `Read on ${pub.venue}` : "Read paper";

  const conferenceLabel = compact
    ? pub.shortConference || pub.conference
    : pub.conference;

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(makeBibTeX(pub));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable (e.g. non-secure context); leave silent fallback.
    }
  };

  return (
    <article className="pub-item">
      <div className="pub-rail">
        <div className="pub-year">{pub.date}</div>
        <span className="pub-venue-chip">{venueCode}</span>
      </div>
      <div>
        <p className="pub-title">
          {pub.link ? (
            <a href={pub.link} target="_blank" rel="noopener noreferrer">
              {pub.title}
            </a>
          ) : (
            pub.title
          )}
        </p>
        <p className="pub-venue">{conferenceLabel}</p>
      </div>
      <div className="pub-actions">
        {pub.link && (
          <a
            href={pub.link}
            target="_blank"
            rel="noopener noreferrer"
            className="pub-action-link"
          >
            ↗ {compact ? "Read" : publisherLabel}
          </a>
        )}
        {!compact && pub.doi && (
          <a
            href={`https://doi.org/${pub.doi}`}
            target="_blank"
            rel="noopener noreferrer"
            className="pub-doi"
          >
            DOI: {pub.doi}
          </a>
        )}
        {!compact && (
          <button
            type="button"
            className={`pub-copy-btn${copied ? " copied" : ""}`}
            onClick={handleCopyBibtex}
            aria-label={`Copy BibTeX citation for ${pub.title}`}
          >
            {copied ? "Copied BibTeX" : "Copy BibTeX"}
          </button>
        )}
      </div>
    </article>
  );
}
