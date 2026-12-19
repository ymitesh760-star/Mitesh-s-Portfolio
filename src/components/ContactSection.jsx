import React, { useState } from "react";
import { IDENTITY } from "../data/portfolioData";

export default function ContactSection({ onOpenCredits }) {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(IDENTITY.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name || "Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${IDENTITY.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="chapter-section contact-section">
      <div className="section-container">
        <div className="chapter-header">
          <span className="chapter-index">FINAL CHAMBER</span>
          <span className="chapter-divider" aria-hidden="true" />
          <span className="chapter-label">SYSTEM SHUTDOWN // TRANSMISSION</span>
        </div>

        <h2 className="contact-mega-title">
          HAVE AN IDEA?
          <br />
          <span className="text-electric">LET&apos;S BUILD IT.</span>
        </h2>

        <div className="contact-grid">
          <div className="contact-direct-col">
            <p className="contact-lead">
              Available for software engineering roles, creative development collaborations, and
              experimental digital builds.
            </p>

            <div className="email-copy-box">
              <a href={`mailto:${IDENTITY.email}`} className="email-direct-link">
                {IDENTITY.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-outline"
                aria-label="Copy email address"
              >
                {copied ? "COPIED ✓" : "COPY EMAIL"}
              </button>
            </div>

            <div className="contact-socials">
              <a
                href={IDENTITY.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="social-link"
              >
                GITHUB ↗
              </a>
              <a
                href={IDENTITY.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="social-link"
              >
                LINKEDIN ↗
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="contact-name">NAME</label>
              <input
                id="contact-name"
                type="text"
                required
                placeholder="Your name"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label htmlFor="contact-email">EMAIL</label>
              <input
                id="contact-email"
                type="email"
                required
                placeholder="you@domain.com"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label htmlFor="contact-message">MESSAGE</label>
              <textarea
                id="contact-message"
                rows={4}
                required
                placeholder="Tell me about your project or idea..."
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              />
            </div>
            <button type="submit" className="btn-electric">
              <span>{submitted ? "OPENING MAIL CLIENT..." : "SEND TRANSMISSION"}</span>
              <span aria-hidden="true">→</span>
            </button>
          </form>
        </div>

        <footer className="cinematic-footer">
          <span>© {new Date().getFullYear()} MITESH YADAV. ALL RIGHTS RESERVED.</span>
          <button type="button" onClick={onOpenCredits} className="credits-trigger-btn">
            [ UNLOCK POST-CREDITS EXPERIENCE ]
          </button>
        </footer>
      </div>
    </section>
  );
}
