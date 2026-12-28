import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, Check, Copy, ExternalLink } from 'lucide-react';
import { BrandMark, DotMatrixGlobe } from './BrandMark';
import { CONTACT_INFO, getPortfolioContent, type Lang } from '../data/portfolio';

interface ContactSectionProps {
  lang: Lang;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);

  const { ui } = getPortfolioContent(lang);

  useEffect(() => {
    setSubmittedNote(null);
  }, [lang]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_INFO.email;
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
    const cleanSubject = subject.trim() || ui.contact.defaultSubject;
    const bodyLines = [
      name.trim() ? `${ui.contact.fromPrefix} ${name.trim()}` : '',
      '',
      message.trim() || ui.contact.defaultBody,
    ]
      .filter(Boolean)
      .join('\n');

    const mailtoUrl = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
      cleanSubject
    )}&body=${encodeURIComponent(bodyLines)}`;

    setSubmittedNote(ui.contact.statusNote(cleanSubject, CONTACT_INFO.email));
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
              {ui.contact.tag}
            </span>
            <h2
              id="contact-heading"
              className="section-title"
              style={{ color: 'var(--white)', marginTop: '0.7rem' }}
            >
              {ui.contact.heading}
            </h2>
            <p className="contact-mission">{ui.contact.mission}</p>
          </div>

          <div className="contact-grid">
            <div className="channels-panel">
              <div className="channel-row">
                <div>
                  <span className="channel-label">{ui.contact.emailLabel}</span>
                  <a href={`mailto:${CONTACT_INFO.email}`} className="channel-value">
                    {CONTACT_INFO.email}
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
                      <span>{ui.contact.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} strokeWidth={1.75} />
                      <span>{ui.contact.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="channel-row">
                <div>
                  <span className="channel-label">{ui.contact.linkedinLabel}</span>
                  <a
                    href={CONTACT_INFO.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="channel-value"
                  >
                    {CONTACT_INFO.linkedinHandle}
                  </a>
                </div>
                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-mono btn-mono-outline-white"
                >
                  {ui.contact.linkedinBtn} <ExternalLink size={13} strokeWidth={1.75} />
                </a>
              </div>

              <div className="channel-row">
                <div>
                  <span className="channel-label">{ui.contact.githubLabel}</span>
                  <a
                    href={CONTACT_INFO.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="channel-value"
                  >
                    {CONTACT_INFO.githubHandle}
                  </a>
                </div>
                <a
                  href={CONTACT_INFO.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-mono btn-mono-outline-white"
                >
                  {ui.contact.githubBtn} <ExternalLink size={13} strokeWidth={1.75} />
                </a>
              </div>

              <div className="channel-row">
                <div>
                  <span className="channel-label">{ui.contact.locationLabel}</span>
                  <span className="channel-value">{ui.contact.locationValue}</span>
                </div>
                <span className="mono" style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.85)' }}>
                  UTC+07 · WIB
                </span>
              </div>
            </div>

            <div className="receipt-wrapper">
              <div className="receipt-edge" aria-hidden="true" />
              <form className="receipt-card" onSubmit={handleSubmit}>
                <div className="receipt-head">
                  <div className="receipt-head-title">{ui.contact.formTitle}</div>
                  <div className="receipt-head-sub">
                    {ui.contact.formToPrefix} {CONTACT_INFO.email.toUpperCase()} · 2026
                  </div>
                </div>

                <div className="receipt-field">
                  <label htmlFor="contact-name">{ui.contact.nameLabel}</label>
                  <input
                    id="contact-name"
                    type="text"
                    className="receipt-input"
                    placeholder={ui.contact.namePlaceholder}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </div>

                <div className="receipt-field">
                  <label htmlFor="contact-subject">{ui.contact.subjectLabel}</label>
                  <input
                    id="contact-subject"
                    type="text"
                    className="receipt-input"
                    placeholder={ui.contact.subjectPlaceholder}
                    value={subject}
                    onChange={(event) => setSubject(event.target.value)}
                  />
                </div>

                <div className="receipt-field">
                  <label htmlFor="contact-message">{ui.contact.messageLabel}</label>
                  <textarea
                    id="contact-message"
                    className="receipt-textarea"
                    placeholder={ui.contact.messagePlaceholder}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    required
                  />
                </div>

                <button id="contact-submit-btn" type="submit" className="receipt-submit">
                  <span>{ui.contact.submitBtn}</span>
                  <ArrowRight size={14} strokeWidth={1.75} />
                </button>

                {submittedNote && (
                  <div className="receipt-status" role="status">
                    {submittedNote}
                  </div>
                )}

                <div className="receipt-footer-note">{ui.contact.footerNote}</div>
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
              {CONTACT_INFO.fullName.toUpperCase()}
            </span>
          </div>

          <div className="footer-links">
            <a href="#portofolio">{ui.nav.portofolio.charAt(0) + ui.nav.portofolio.slice(1).toLowerCase()}¹</a>
            <a href="#bio">{ui.nav.bio.charAt(0) + ui.nav.bio.slice(1).toLowerCase()}²</a>
            <a href="#awards">{ui.nav.awardsLink}</a>
            <a href="#projek">{ui.nav.projek.charAt(0) + ui.nav.projek.slice(1).toLowerCase()}³</a>
            <a href="#contact">{ui.nav.contact.charAt(0) + ui.nav.contact.slice(1).toLowerCase()}⁴</a>
          </div>

          <div className="footer-copy">
            © 2026 {CONTACT_INFO.fullName} · {ui.contact.copyrightText}
          </div>
        </div>
      </footer>
    </>
  );
}
