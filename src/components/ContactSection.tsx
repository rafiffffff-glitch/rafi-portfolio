import { useState, type FormEvent } from 'react';
import { ArrowRight, Check, Copy, ExternalLink } from 'lucide-react';
import { BrandMark, DotMatrixGlobe } from './BrandMark';
import { PROFILE } from '../data/portfolio';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanSubject = subject.trim() || 'Portfolio Inquiry — Collaboration / Internship';
    const bodyLines = [
      name.trim() ? `From: ${name.trim()}` : '',
      '',
      message.trim() || 'Hi Rafi, I visited your portfolio and would like to connect.',
    ]
      .filter(Boolean)
      .join('\n');

    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      cleanSubject
    )}&body=${encodeURIComponent(bodyLines)}`;

    setSubmittedNote(
      `Opening your email client to send "${cleanSubject}" to ${PROFILE.email}.`
    );
    window.location.href = mailtoUrl;
  };

  return (
    <>
      <section id="contact" className="contact-section has-grain" aria-labelledby="contact-heading">
        <div className="container">
          <div className="contact-top-banner">
            <div className="contact-globe-wrap">
              <DotMatrixGlobe />
            </div>
            <span className="section-tag" style={{ color: 'rgba(255,255,255,0.88)' }}>
              [04 / CONTACT · GET IN TOUCH]
            </span>
            <h2
              id="contact-heading"
              className="section-title"
              style={{ color: 'var(--white)', marginTop: '0.7rem' }}
            >
              Let’s build something precise together
            </h2>
            <p className="contact-mission">
              OPEN FOR INTERNSHIPS &amp; COLLABORATIVE PROJECTS IN DATA ANALYTICS, AI ENGINEERING,
              AND CLOUD COMPUTING.
            </p>
          </div>

          <div className="contact-grid">
            {/* Direct public channels (no phone number included) */}
            <div className="channels-panel">
              <div className="channel-row">
                <div>
                  <span className="channel-label">EMAIL · PRIMARY</span>
                  <a href={`mailto:${PROFILE.email}`} className="channel-value">
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  id="copy-email-btn"
                  type="button"
                  className="btn-mono btn-mono-white"
                  onClick={handleCopyEmail}
                >
                  {copied ? (
                    <>
                      <Check size={13} strokeWidth={2} />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} strokeWidth={1.75} />
                      <span>COPY EMAIL</span>
                    </>
                  )}
                </button>
              </div>

              <div className="channel-row">
                <div>
                  <span className="channel-label">LINKEDIN</span>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="channel-value"
                  >
                    {PROFILE.linkedinHandle}
                  </a>
                </div>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-mono btn-mono-outline-white"
                >
                  CONNECT <ExternalLink size={13} strokeWidth={1.75} />
                </a>
              </div>

              <div className="channel-row">
                <div>
                  <span className="channel-label">GITHUB</span>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="channel-value"
                  >
                    {PROFILE.githubHandle}
                  </a>
                </div>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-mono btn-mono-outline-white"
                >
                  VIEW REPOS <ExternalLink size={13} strokeWidth={1.75} />
                </a>
              </div>

              <div className="channel-row">
                <div>
                  <span className="channel-label">BASE LOCATION</span>
                  <span className="channel-value">{PROFILE.location}</span>
                </div>
                <span className="mono" style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.85)' }}>
                  UTC+07 · WIB
                </span>
              </div>
            </div>

            {/* Signature Datalane serrated thermal-receipt composer */}
            <div className="receipt-wrapper">
              <div className="receipt-edge" aria-hidden="true" />
              <form className="receipt-card" onSubmit={handleSubmit}>
                <div className="receipt-head">
                  <div className="receipt-head-title">Dispatch Message</div>
                  <div className="receipt-head-sub">
                    TO: {PROFILE.email.toUpperCase()} · 2026
                  </div>
                </div>

                <div className="receipt-field">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    className="receipt-input"
                    placeholder="Alex Pratama / Engineering Team"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </div>

                <div className="receipt-field">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    type="text"
                    className="receipt-input"
                    placeholder="AI Engineering Internship / Project Collaboration"
                    value={subject}
                    onChange={(event) => setSubject(event.target.value)}
                  />
                </div>

                <div className="receipt-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    className="receipt-textarea"
                    placeholder="Share context about the role, research topic, or build you have in mind..."
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    required
                  />
                </div>

                <button id="contact-submit-btn" type="submit" className="receipt-submit">
                  <span>TRANSMIT MESSAGE</span>
                  <ArrowRight size={14} strokeWidth={1.75} />
                </button>

                {submittedNote && (
                  <div className="receipt-status" role="status">
                    {submittedNote}
                  </div>
                )}

                <div className="receipt-footer-note">Thank you for visiting.</div>
              </form>
              <div className="receipt-edge receipt-edge-bottom" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem' }}>
            <BrandMark size={24} />
            <span className="sans" style={{ fontWeight: 700, fontSize: '0.88rem', letterSpacing: '-0.01em' }}>
              {PROFILE.fullName.toUpperCase()}
            </span>
          </div>

          <div className="footer-links">
            <a href="#portofolio">Portofolio¹</a>
            <a href="#bio">Bio²</a>
            <a href="#awards">Awards</a>
            <a href="#projek">Projek³</a>
            <a href="#contact">Contact⁴</a>
          </div>

          <div className="footer-copy">
            © 2026 {PROFILE.fullName} · Built with React, Vite &amp; Vanilla CSS
          </div>
        </div>
      </footer>
    </>
  );
}
