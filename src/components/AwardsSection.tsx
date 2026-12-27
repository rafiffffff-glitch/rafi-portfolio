import { useEffect, useState } from 'react';
import { Award, ChevronLeft, ChevronRight, ExternalLink, Maximize2, X } from 'lucide-react';
import {
  CERTIFICATES,
  HONORS,
  type CertIssuer,
  type CertificateItem,
} from '../data/portfolio';

const CERT_FILTERS: Array<{ id: CertIssuer; label: string }> = [
  { id: 'ALL', label: 'ALL [07]' },
  { id: 'GOOGLE', label: 'GOOGLE [03]' },
  { id: 'ANTHROPIC', label: 'ANTHROPIC [02]' },
  { id: 'OPENAI', label: 'OPENAI [01]' },
  { id: 'COMMUNITY', label: 'COMMUNITY [01]' },
];

function OpenAIBadgeArt({ cert }: { cert: CertificateItem }) {
  return (
    <div className="cert-custom-badge has-grain">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="mono" style={{ fontSize: '0.62rem', letterSpacing: '0.09em' }}>
          [OPENAI · CREDENTIAL]
        </span>
        <span className="mono" style={{ fontSize: '0.62rem', opacity: 0.85 }}>
          {cert.issuedDate}
        </span>
      </div>
      <div>
        <div
          className="sans"
          style={{ fontSize: '1.35rem', fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1.1 }}
        >
          AI Foundations
        </div>
        <div
          className="serif"
          style={{ fontSize: '0.82rem', opacity: 0.9, marginTop: '0.35rem' }}
        >
          Issued to Rafi Ihsan Santoso · Valid through Jun 2027
        </div>
      </div>
      <div
        className="mono"
        style={{
          fontSize: '0.64rem',
          borderTop: '1px solid rgba(255,255,255,0.35)',
          paddingTop: '0.5rem',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <span>ID: {cert.credentialId}</span>
        <span>VERIFIED</span>
      </div>
    </div>
  );
}

export function AwardsSection() {
  const [filter, setFilter] = useState<CertIssuer>('ALL');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleCerts =
    filter === 'ALL'
      ? CERTIFICATES
      : CERTIFICATES.filter((item) => item.issuerGroup === filter);

  const activeCert = lightboxIndex !== null ? visibleCerts[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleCerts.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleCerts.length) % visibleCerts.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, visibleCerts.length]);

  const handleFilterChange = (next: CertIssuer) => {
    setFilter(next);
    setLightboxIndex(null);
  };

  return (
    <section id="awards" className="awards-section" aria-labelledby="awards-heading">
      <div className="container">
        <div className="section-heading-row">
          <div>
            <span className="section-tag" style={{ color: 'var(--gray-dark)' }}>
              [02.1 / HONORS &amp; CERTIFICATIONS]
            </span>
            <h2 id="awards-heading" className="section-title" style={{ color: 'var(--white)' }}>
              Awards, finalist honors &amp;{' '}
              <span className="highlight-blue">verified credentials</span>
            </h2>
          </div>
          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--gray-dark)' }}>
            2026 RECORD · 02 HONORS · 07 CERTIFICATES
          </span>
        </div>

        <h3 className="awards-subhead">
          <Award size={14} strokeWidth={1.75} />
          <span>Competition Finalist Honors</span>
        </h3>

        <div className="honors-grid">
          {HONORS.map((honor) => (
            <article key={honor.id} className="honor-card">
              <div>
                <div className="honor-top">
                  <span
                    className={`honor-badge ${
                      honor.accent === 'cobalt' ? 'honor-badge-blue' : ''
                    }`}
                  >
                    {honor.badge}
                  </span>
                  <span className="honor-year">
                    {honor.code} · {honor.year}
                  </span>
                </div>
                <h4 className="honor-title">{honor.title}</h4>
                <p className="honor-desc">{honor.description}</p>
              </div>
              <div className="honor-tags">
                {honor.domains.map((domain) => (
                  <span key={domain} className="schema-chip schema-chip-dark">
                    {domain}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="filter-bar">
          <h3 className="awards-subhead" style={{ margin: 0 }}>
            <span>Verified Certifications &amp; Badges</span>
          </h3>

          <div className="filter-tabs" role="tablist" aria-label="Filter certificates by issuer">
            {CERT_FILTERS.map((tab) => (
              <button
                key={tab.id}
                id={`cert-filter-${tab.id.toLowerCase()}`}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                className={`filter-tab ${filter === tab.id ? 'is-active' : ''}`}
                onClick={() => handleFilterChange(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="certs-grid">
          {visibleCerts.map((cert, idx) => (
            <article key={cert.id} className="cert-card">
              <button
                type="button"
                className="cert-thumb-btn"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Inspect ${cert.title} certificate`}
              >
                {cert.image ? (
                  <img
                    src={cert.image}
                    alt={`${cert.title} certificate issued by ${cert.issuer}`}
                    className="cert-thumb-img"
                    loading="lazy"
                  />
                ) : (
                  <OpenAIBadgeArt cert={cert} />
                )}
              </button>

              <div className="cert-body">
                <div className="cert-meta-top">
                  <span>
                    {cert.code} · {cert.issuer}
                  </span>
                  <span>{cert.issuedDate}</span>
                </div>
                <h4 className="cert-title">{cert.title}</h4>
                <div className="mono" style={{ fontSize: '0.68rem', color: '#D4D4D4' }}>
                  {cert.programType}
                </div>
                {cert.credentialId && (
                  <div className="cert-id">ID: {cert.credentialId}</div>
                )}

                <div className="cert-actions">
                  <button
                    type="button"
                    className="cert-link"
                    onClick={() => setLightboxIndex(idx)}
                  >
                    <Maximize2 size={12} strokeWidth={1.75} />
                    <span>Inspect</span>
                  </button>

                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="cert-link"
                      style={{ color: '#9DA0FF' }}
                    >
                      <span>Verify</span>
                      <ExternalLink size={12} strokeWidth={1.75} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {activeCert && lightboxIndex !== null && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-lightbox-title"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="modal-panel modal-panel-dark"
            style={{ maxWidth: 740 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header modal-header-dark">
              <span className="mono" style={{ fontSize: '0.7rem', letterSpacing: '0.07em' }}>
                [{activeCert.code} · {activeCert.issuer}] ({lightboxIndex + 1}/{visibleCerts.length})
              </span>
              <button
                id="cert-lightbox-close"
                type="button"
                className="modal-close-btn"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close certificate preview"
              >
                <X size={16} strokeWidth={1.75} />
              </button>
            </div>

            <div className="cert-lightbox-body">
              <div className="cert-lightbox-stage">
                {activeCert.image ? (
                  <img
                    src={activeCert.image}
                    alt={`${activeCert.title} full certificate`}
                  />
                ) : (
                  <div style={{ width: '100%', maxWidth: 480, minHeight: 260 }}>
                    <OpenAIBadgeArt cert={activeCert} />
                  </div>
                )}
              </div>

              <div className="cert-lightbox-meta">
                <div>
                  <h3
                    id="cert-lightbox-title"
                    className="sans"
                    style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700 }}
                  >
                    {activeCert.title}
                  </h3>
                  <div
                    className="mono"
                    style={{ fontSize: '0.68rem', color: 'var(--gray-dark)', marginTop: '0.3rem' }}
                  >
                    {activeCert.programType} · Issued {activeCert.issuedDate}
                    {activeCert.credentialId ? ` · ID ${activeCert.credentialId}` : ''}
                  </div>
                </div>

                {activeCert.verifyUrl && (
                  <a
                    href={activeCert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-mono btn-mono-primary"
                  >
                    VERIFY CREDENTIAL <ExternalLink size={13} strokeWidth={1.75} />
                  </a>
                )}
              </div>

              <div
                style={{
                  width: '100%',
                  maxWidth: 640,
                  display: 'flex',
                  justifyContent: 'space-between',
                  paddingTop: '0.75rem',
                  borderTop: '1px solid var(--charcoal-line)',
                }}
              >
                <button
                  type="button"
                  className="btn-mono btn-mono-outline-white"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + visibleCerts.length) % visibleCerts.length
                    )
                  }
                >
                  <ChevronLeft size={14} strokeWidth={1.75} /> PREV
                </button>
                <button
                  type="button"
                  className="btn-mono btn-mono-outline-white"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % visibleCerts.length)
                  }
                >
                  NEXT <ChevronRight size={14} strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
