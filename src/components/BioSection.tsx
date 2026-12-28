import { getPortfolioContent, type Lang } from '../data/portfolio';

interface BioSectionProps {
  lang: Lang;
}

export function BioSection({ lang }: BioSectionProps) {
  const { ui, profile, experience, education, stackGroups } = getPortfolioContent(lang);

  return (
    <section id="bio" className="bio-section" aria-labelledby="bio-heading">
      <div className="container">
        <div className="section-heading-row">
          <div>
            <span className="section-tag" style={{ color: 'var(--bluelane)' }}>
              {ui.bio.tag}
            </span>
            <h2 id="bio-heading" className="section-title">
              {ui.bio.headingStart}
              <span className="highlight-blue">{ui.bio.headingHighlight1}</span>
              {ui.bio.headingMiddle}
              <span className="highlight-blue">{ui.bio.headingHighlight2}</span>
              {ui.bio.headingEnd}
            </h2>
          </div>
          <a href="#awards" className="btn-mono btn-mono-outline-dark">
            {ui.bio.ctaAwards}
          </a>
        </div>

        <div className="bio-layout">
          <div className="bio-prose">
            {profile.bioParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <div className="bio-callout">
              <div className="bio-callout-label">{ui.bio.calloutLabel}</div>
              <p>{profile.bioFocusCallout}</p>
            </div>
          </div>

          <div className="schema-panel" aria-label={ui.bio.schemaAria}>
            <div className="schema-panel-header">
              <span>{ui.bio.schemaHeaderLeft}</span>
              <span>{ui.bio.schemaHeaderRight}</span>
            </div>

            <div className="schema-block">
              <div className="schema-block-title">
                <span>{ui.bio.expTitle}</span>
                <span>{experience.period}</span>
              </div>
              <h3 className="exp-org">{experience.org}</h3>
              <p className="exp-role">
                {experience.role} · {experience.location}
              </p>
              <p className="exp-desc">{experience.summary}</p>
              <div className="exp-metrics-grid">
                {experience.metrics.map((metric) => (
                  <div key={metric.label} className="exp-metric">
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="schema-block">
              <div className="schema-block-title">
                <span>{ui.bio.eduTitle}</span>
                <span>{ui.bio.eduRange}</span>
              </div>
              {education.map((item) => (
                <div key={item.school} className="edu-item">
                  <div className="edu-head">
                    <h4 className="edu-school">{item.school}</h4>
                    <span className="edu-period">{item.period}</span>
                  </div>
                  <p className="edu-degree">
                    {item.degree} · {item.location}
                  </p>
                  <p className="edu-note">{item.notes}</p>
                </div>
              ))}
            </div>

            <div className="schema-block">
              <div className="schema-block-title">
                <span>{ui.bio.stackTitle}</span>
                <span>{ui.bio.stackRight}</span>
              </div>
              <div className="stack-groups">
                {stackGroups.map((group) => (
                  <div key={group.label} className="stack-group-row">
                    <span className="stack-group-key">{group.label}</span>
                    <div className="chip-list">
                      {group.items.map((tech) => (
                        <span
                          key={tech}
                          className={`schema-chip ${
                            group.label === 'AI / ML & Data' ? '' : 'schema-chip-neutral'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
