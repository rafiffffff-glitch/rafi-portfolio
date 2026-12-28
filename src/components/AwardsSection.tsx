import { useEffect, useState } from 'react';
import { Award, ChevronLeft, ChevronRight, ExternalLink, Maximize2, X } from 'lucide-react';
import { getPortfolioContent, type CertIssuer, type Lang } from '../data/portfolio';

interface AwardsSectionProps {
  lang: Lang;
}

export function AwardsSection({ lang }: AwardsSectionProps) {
  const [filter, setFilter] = useState<CertIssuer>('ALL');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const { ui, honors, certificates } = getPortfolioContent(lang);

  const visibleCerts =
    filter === 'ALL'
      ? certificates
      : certificates.filter((item) => item.issuerGroup === filter);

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
              {ui.awards.tag}
            </span>
            <h2 id="awards-heading" className="section-title" style={{ color: 'var(--white)' }}>
              {ui.awards.headingStart}
              <span className="highlight-blue">{ui.awards.headingHighlight}</span>
            </h2>
          </div>
          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--gray-dark)' }}>
            {ui.awards.recordCount}
          </span>
        </div>

        <h3 className="awards-subhead">
          <Award size={14} strokeWidth={1.75} />
          <span>{ui.awards.honorsSubhead}</span>
        </h3>

        <div className="honors-grid">
          {honors.map((honor) => (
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
            <span>{ui.awards.certsSubhead}</span>
          </h3>

          <div className="filter-tabs" role="tablist" aria-label={ui.awards.filterAria}>
            {ui.awards.filters.map((tab) => (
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
                aria-label={`${ui.awards.inspect} ${cert.title}`}
              >
                {cert.image && (
                  <img
                    src={cert.image}
                    alt={`${cert.title} (${cert.issuer})`}
                    className="cert-thumb-img"
                    loading="lazy"
                  />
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
                    <span>{ui.awards.inspect}</span>
                  </button>

                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="cert-link"
                      style={{ color: '#9DA0FF' }}
                    >
                      <span>{ui.awards.verify}</span>
                      <ExternalLink size={12} strokeWidth={1.75} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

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
                aria-label={ui.awards.closePreviewAria}
              >
                <X size={16} strokeWidth={1.75} />
              </button>
            </div>

            <div className="cert-lightbox-body">
              <div className="cert-lightbox-stage">
                {activeCert.image && (
                  <img
                    src={activeCert.image}
                    alt={`${activeCert.title} (${activeCert.issuer})`}
                  />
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
                    {activeCert.programType} · {ui.awards.issuedPrefix} {activeCert.issuedDate}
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
                    {ui.awards.verifyCredential} <ExternalLink size={13} strokeWidth={1.75} />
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
                  <ChevronLeft size={14} strokeWidth={1.75} /> {ui.awards.prev}
                </button>
                <button
                  type="button"
                  className="btn-mono btn-mono-outline-white"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % visibleCerts.length)
                  }
                >
                  {ui.awards.next} <ChevronRight size={14} strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
