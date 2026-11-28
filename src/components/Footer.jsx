import { profile } from "../data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <span className="footer-copy">
            © {new Date().getFullYear()} {profile.name}
          </span>
          <div className="footer-links">
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={profile.links.googleScholar} target="_blank" rel="noopener noreferrer">
              Scholar
            </a>
            <a href={profile.links.orcid} target="_blank" rel="noopener noreferrer">
              ORCID
            </a>
            <a href={profile.links.credly} target="_blank" rel="noopener noreferrer">
              Credly
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
