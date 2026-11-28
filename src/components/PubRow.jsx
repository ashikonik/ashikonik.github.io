/**
 * One publication row, used on both the Publications page and the Home preview.
 * - `compact`: uses `shortConference` (without leading year duplication) and
 *   keeps the right rail concise while full DOI stays on /publications.
 */
export default function PubRow({ pub, compact = false }) {
  const venueCode = pub.conference?.includes("DCOSS")
    ? "DCOSS-IoT"
    : pub.conference?.includes("ICCIT")
      ? "ICCIT"
      : pub.conference?.includes("QPAIN")
        ? "QPAIN"
        : "IEEE";

  const conferenceLabel = compact
    ? pub.shortConference || pub.conference
    : pub.conference;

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
            ↗ {compact ? "Read" : "Read on IEEE"}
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
      </div>
    </article>
  );
}
