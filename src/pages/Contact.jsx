import { useState } from "react";
import { profile } from "../data";
import Reveal from "../components/Reveal";
import useDocumentTitle from "../components/useDocumentTitle";

// Web3Forms access key is public-by-design (it must ship in the client bundle).
const WEB3FORMS_KEY = "36de9682-fd47-44c0-b621-b421795fa542";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ContactIcon({ type }) {
  const props = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
  };

  switch (type) {
    case "email":
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
    case "phone":
      return (
        <svg {...props}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      );
    case "github":
      return (
        <svg {...props}>
          <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...props}>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case "scholar":
      return (
        <svg {...props}>
          <path d="M22 10 12 5 2 10l10 5 10-5z" />
          <path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
        </svg>
      );
    case "orcid":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <line x1="8.5" y1="10" x2="8.5" y2="16" />
          <circle cx="8.5" cy="7.5" r="0.6" fill="currentColor" />
          <path d="M12 10v6h2.2a3 3 0 0 0 0-6H12z" />
        </svg>
      );
    case "credly":
      return (
        <svg {...props}>
          <circle cx="12" cy="9" r="5.5" />
          <path d="m9 14-1 7 4-2.2L16 21l-1-7" />
        </svg>
      );
    case "website":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z" />
        </svg>
      );
    default:
      return null;
  }
}

const CONTACTS = [
  {
    type: "email",
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    type: "phone",
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
  },
  {
    type: "github",
    label: "GitHub",
    value: "github.com/ashikonik",
    href: profile.links.github,
  },
  {
    type: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/ashikonik",
    href: profile.links.linkedin,
  },
  {
    type: "scholar",
    label: "Google Scholar",
    value: "Scholar Profile",
    href: profile.links.googleScholar,
  },
  {
    type: "orcid",
    label: "ORCID",
    value: "0009-0008-1047-4361",
    href: profile.links.orcid,
  },
  {
    type: "credly",
    label: "Credly",
    value: "Verified Badges",
    href: profile.links.credly,
  },
  {
    type: "website",
    label: "Website",
    value: "ashikonik.github.io",
    href: profile.links.website,
  },
];

function validate(data) {
  const next = {};
  if (!data.name.trim()) next.name = "Please enter your name.";
  if (!data.email.trim()) {
    next.email = "Please enter your email address.";
  } else if (!EMAIL_RE.test(data.email.trim())) {
    next.email = "Please enter a valid email address.";
  }
  if (!data.message.trim()) {
    next.message = "Please enter a message.";
  }
  return next;
}

export default function Contact() {
  useDocumentTitle("Contact");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    botcheck: false,
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("ready");
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      // Clipboard API unavailable.
    }
  };

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.botcheck) return;

    const fieldErrors = validate(formData);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setStatus("sending");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          subject: `Portfolio Contact: ${formData.name.trim()}`,
        }),
      });

      const result = await res.json();
      if (result.success) {
        setStatus("sent");
        setFormData({ name: "", email: "", message: "", botcheck: false });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <p className="section-label">Contact</p>
      <h1 className="section-title">Get in Touch</h1>
      <p className="lede">
        The fastest way to reach me is the form below. If you're working on
        something specific, a direct message on LinkedIn or email usually goes
        faster.
      </p>

      <Reveal as="section" className="contact-form-section">
        {status === "sent" ? (
          <div className="form-success">
            <p className="form-success-title">
              Message sent. I'll get back to you soon.
            </p>
            <button
              type="button"
              onClick={() => setStatus("ready")}
              className="form-reset-btn"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="contact-form" noValidate>
            <input
              type="checkbox"
              name="botcheck"
              checked={formData.botcheck}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              className="sr-only"
              aria-hidden="true"
            />

            <div className="form-group">
              <label htmlFor="contact-name">Your name</label>
              <input
                type="text"
                id="contact-name"
                name="name"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
                required
              />
              {errors.name && (
                <p id="contact-name-error" className="form-field-error" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Your email</label>
              <input
                type="email"
                id="contact-email"
                name="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "contact-email-error" : undefined}
                required
              />
              {errors.email && (
                <p id="contact-email-error" className="form-field-error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                required
              />
              {errors.message && (
                <p id="contact-message-error" className="form-field-error" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            <button type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Send message"}
            </button>

            {status === "error" && (
              <p className="form-error" role="alert">
                Something went wrong sending that. Try emailing me directly
                instead.
              </p>
            )}
          </form>
        )}
      </Reveal>

      <Reveal as="div" className="contact-direct" delay={120}>
        <p className="section-label">Or reach me directly</p>
        <div className="contact-grid">
          {CONTACTS.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={
                c.href.startsWith("mailto:") || c.href.startsWith("tel:")
                  ? undefined
                  : "_blank"
              }
              rel="noopener noreferrer"
              className="contact-card"
            >
              <span className="contact-icon" aria-hidden="true">
                <ContactIcon type={c.type} />
              </span>
              <span className="contact-body">
                <span className="contact-label">{c.label}</span>
                <span className="contact-value">{c.value}</span>
              </span>
            </a>
          ))}
        </div>
      </Reveal>

      <Reveal as="div" className="contact-location" delay={180}>
        <p className="section-label">Location</p>
        <p>
          <span title="GMT+6 · real Dhaka road-network latency">
            {profile.location}
          </span>
          <button
            type="button"
            className={`inline-copy-btn${emailCopied ? " copied" : ""}`}
            onClick={handleCopyEmail}
          >
            {emailCopied ? "Email copied" : "Copy email"}
          </button>
        </p>
      </Reveal>
    </>
  );
}
