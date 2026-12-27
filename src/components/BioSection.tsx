import { EDUCATION, EXPERIENCE, PROFILE, STACK_GROUPS } from '../data/portfolio';

export function BioSection() {
  return (
    <section id="bio" className="bio-section" aria-labelledby="bio-heading">
      <div className="container">
        <div className="section-heading-row">
          <div>
            <span className="section-tag" style={{ color: 'var(--bluelane)' }}>
              [02 / BIO · ABOUT]
            </span>
            <h2 id="bio-heading" className="section-title">
              Building <span className="highlight-blue">calibrated AI</span>, data pipelines &amp;{' '}
              <span className="highlight-blue">resilient web</span> systems
            </h2>
          </div>
          <a href="#awards" className="btn-mono btn-mono-outline-dark">
            HONORS &amp; CERTS ↓
          </a>
        </div>

        <div className="bio-layout">
          <div className="bio-prose">
            {PROFILE.bioParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <div className="bio-callout">
              <div className="bio-callout-label">[CURRENT_FOCUS · COLLABORATION]</div>
              <p>{PROFILE.bioFocusCallout}</p>
            </div>
          </div>

          <div className="schema-panel" aria-label="Identity schema, experience, education, and technical stack">
            <div className="schema-panel-header">
              <span>IDENTITY_SCHEMA.JSON</span>
              <span>LOC: BANDUNG, ID</span>
            </div>

            <div className="schema-block">
              <div className="schema-block-title">
                <span>EXPERIENCE_01</span>
                <span>{EXPERIENCE.period}</span>
              </div>
              <h3 className="exp-org">{EXPERIENCE.org}</h3>
              <p className="exp-role">
                {EXPERIENCE.role} · {EXPERIENCE.location}
              </p>
              <p className="exp-desc">{EXPERIENCE.summary}</p>
              <div className="exp-metrics-grid">
                {EXPERIENCE.metrics.map((metric) => (
                  <div key={metric.label} className="exp-metric">
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="schema-block">
              <div className="schema-block-title">
                <span>EDUCATION_HISTORY</span>
                <span>2023 – PRESENT</span>
              </div>
              {EDUCATION.map((item) => (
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
                <span>CORE_STACK_MATRIX</span>
                <span>VERIFIED_SKILLS</span>
              </div>
              <div className="stack-groups">
                {STACK_GROUPS.map((group) => (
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
