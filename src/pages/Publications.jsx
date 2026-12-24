import { publications } from "../data";
import PubRow from "../components/PubRow";
import Reveal from "../components/Reveal";
import useDocumentTitle from "../components/useDocumentTitle";

// Newest first by publication date (YYYYMM); falls back to year.
const sorted = [...publications].sort(
  (a, b) =>
    (b.publishedOrder || Number(b.date)) - (a.publishedOrder || Number(a.date))
);

export default function Publications() {
  useDocumentTitle("Publications");

  return (
    <>
      <Reveal>
        <p className="section-label">Publications</p>
        <h1 className="section-title">
          {publications.length} Conference Papers
        </h1>
        <p className="section-subtitle">
          Published across 4 venues (NSysS, DCOSS-IoT, QPAIN, ICCIT) · IEEE &amp; ACM
        </p>
      </Reveal>

      <Reveal delay={120} className="pub-list">
        {sorted.map((pub) => (
          <PubRow pub={pub} key={pub.doi || pub.title} />
        ))}
      </Reveal>
    </>
  );
}
