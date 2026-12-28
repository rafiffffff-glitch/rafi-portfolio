import { useEffect, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import {
  getPortfolioContent,
  type Lang,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import { ProjectDiagram } from './ProjectDiagrams';

interface ProjectsSectionProps {
  lang: Lang;
  selectedProjectId: string | null;
  onSelectProject: (id: string | null) => void;
}

export function ProjectsSection({
  lang,
  selectedProjectId,
  onSelectProject,
}: ProjectsSectionProps) {
  const [category, setCategory] = useState<ProjectCategory>('ALL');
  const [figureIndex, setFigureIndex] = useState(0);

  const { ui, projects } = getPortfolioContent(lang);

  const visibleProjects =
    category === 'ALL'
      ? projects
      : projects.filter((project) => project.category === category);

  const activeProject: ProjectItem | null =
    selectedProjectId ? projects.find((p) => p.id === selectedProjectId) ?? null : null;

  useEffect(() => {
    setFigureIndex(0);
  }, [selectedProjectId]);

  useEffect(() => {
    if (!activeProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onSelectProject(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject, onSelectProject]);

  const activeFigure =
    activeProject?.figures && activeProject.figures.length > 0
      ? activeProject.figures[Math.min(figureIndex, activeProject.figures.length - 1)]
      : null;

  return (
    <section id="projek" className="projects-section" aria-labelledby="projek-heading">
      <div className="container">
        <div className="section-heading-row">
          <div>
            <span className="section-tag" style={{ color: 'var(--bluelane)' }}>
              {ui.projects.tag}
            </span>
            <h2 id="projek-heading" className="section-title">
              {ui.projects.headingStart}
              <span className="highlight-blue">{ui.projects.headingHighlight}</span>
            </h2>
          </div>

          <div
            className="filter-tabs filter-tabs-light"
            role="tablist"
            aria-label={ui.projects.filterAria}
          >
            {ui.projects.filters.map((tab) => (
              <button
                key={tab.id}
                id={`project-filter-${tab.id.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                type="button"
                role="tab"
                aria-selected={category === tab.id}
                className={`filter-tab ${category === tab.id ? 'is-active' : ''}`}
                onClick={() => setCategory(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => {
            const isWide = category === 'ALL' && Boolean(project.featuredWide);
            const primaryFigure = project.figures?.[0];

            return (
              <article
                key={project.id}
                className={`project-card ${isWide ? 'is-wide' : ''}`}
              >
                <button
                  type="button"
                  className="project-card-visual"
                  onClick={() => onSelectProject(project.id)}
                  aria-label={ui.projects.openStudyAria(project.title)}
                >
                  <span className="project-visual-tag">
                    {project.figures
                      ? ui.projects.figuresBadge(project.figures.length)
                      : ui.projects.diagramBadge}
                  </span>

                  {primaryFigure ? (
                    <img
                      src={primaryFigure.src}
                      alt={primaryFigure.caption}
                      loading="lazy"
                    />
                  ) : project.diagramKey ? (
                    <ProjectDiagram diagramKey={project.diagramKey} />
                  ) : null}
                </button>

                <div className="project-card-body">
                  <div>
                    <div className="project-meta-row">
                      <span>
                        <span className="project-code">{project.code}</span> ·{' '}
                        {ui.projects.categoryLabels[project.category]}
                      </span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-summary">{project.summary}</p>
                  </div>

                  <div className="project-metrics-strip">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="project-metric-item">
                        <strong>{metric.value}</strong>
                        <span>{metric.label}</span>
                      </div>
                    ))}
                  </div>

                  <div className="chip-list">
                    {project.tech.slice(0, 5).map((item) => (
                      <span key={item} className="schema-chip schema-chip-neutral">
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="project-card-footer">
                    <button
                      id={`open-project-${project.id}`}
                      type="button"
                      className="btn-go-deeper"
                      onClick={() => onSelectProject(project.id)}
                    >
                      {ui.projects.goDeeper}
                    </button>

                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mono"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.32rem',
                          fontSize: '0.68rem',
                          letterSpacing: '0.05em',
                          textTransform: 'uppercase',
                          color: 'var(--bluelane)',
                          fontWeight: 600,
                        }}
                      >
                        <span>{ui.projects.githubLabel}</span>
                        <ExternalLink size={12} strokeWidth={1.75} />
                      </a>
                    ) : (
                      <span
                        className="mono"
                        style={{ fontSize: '0.66rem', color: 'var(--gray-medium)' }}
                      >
                        {project.role}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activeProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={() => onSelectProject(null)}
        >
          <div
            className="modal-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <span className="mono" style={{ fontSize: '0.72rem', letterSpacing: '0.07em' }}>
                [{activeProject.code} · {ui.projects.categoryLabels[activeProject.category]}] ·{' '}
                {activeProject.year}
              </span>
              <button
                id="case-study-close"
                type="button"
                className="modal-close-btn"
                onClick={() => onSelectProject(null)}
                aria-label={ui.projects.closeModalAria}
              >
                <X size={16} strokeWidth={1.75} />
              </button>
            </div>

            <div className="modal-content">
              <h3
                id="case-study-title"
                className="sans"
                style={{
                  fontSize: 'clamp(1.45rem, 2.8vw, 2.1rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.1,
                  margin: '0 0 0.45rem',
                }}
              >
                {activeProject.title}
              </h3>
              <p
                className="mono"
                style={{
                  fontSize: '0.72rem',
                  color: 'var(--bluelane)',
                  margin: '0 0 1.25rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                {activeProject.role}
              </p>

              {activeFigure && activeProject.figures ? (
                <div>
                  <div className="modal-gallery-stage">
                    <img src={activeFigure.src} alt={activeFigure.caption} />
                  </div>
                  <div className="modal-gallery-caption">
                    {ui.projects.figPrefix(figureIndex + 1)} {activeFigure.caption}
                  </div>
                  {activeProject.figures.length > 1 && (
                    <div
                      className="modal-gallery-tabs"
                      role="tablist"
                      aria-label={ui.projects.figuresTabAria}
                    >
                      {activeProject.figures.map((fig, idx) => (
                        <button
                          key={fig.src}
                          id={`figure-tab-${idx}`}
                          type="button"
                          role="tab"
                          aria-selected={figureIndex === idx}
                          className={`btn-mono ${
                            figureIndex === idx ? 'btn-mono-primary' : 'btn-mono-outline-dark'
                          }`}
                          onClick={() => setFigureIndex(idx)}
                        >
                          0{idx + 1} · {fig.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : activeProject.diagramKey ? (
                <div className="modal-gallery-stage" style={{ marginBottom: '1.25rem' }}>
                  <ProjectDiagram diagramKey={activeProject.diagramKey} />
                </div>
              ) : null}

              <div className="project-metrics-strip" style={{ marginBottom: '1.25rem' }}>
                {activeProject.metrics.map((metric) => (
                  <div key={metric.label} className="project-metric-item" style={{ padding: '0.85rem' }}>
                    <strong style={{ fontSize: '1.05rem', color: 'var(--bluelane)' }}>
                      {metric.value}
                    </strong>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>

              <div className="modal-story-grid">
                <div className="modal-story-cell">
                  <h4>{ui.projects.storyProblem}</h4>
                  <p>{activeProject.problem}</p>
                </div>
                <div className="modal-story-cell">
                  <h4>{ui.projects.storyApproach}</h4>
                  <p>{activeProject.approach}</p>
                </div>
                <div className="modal-story-cell">
                  <h4>{ui.projects.storyOutcome}</h4>
                  <p>{activeProject.outcome}</p>
                </div>
              </div>

              {activeProject.flowSteps && activeProject.flowSteps.length > 0 && (
                <div className="modal-flow-block" aria-label={ui.projects.flowHeader}>
                  <div className="modal-flow-head">
                    <span>{ui.projects.flowHeader}</span>
                    <span>{ui.projects.flowStagesCount(activeProject.flowSteps.length)}</span>
                  </div>
                  {activeProject.flowSteps.map((step) => (
                    <div key={step.stage} className="modal-flow-row">
                      <span className="modal-flow-stage">{step.stage}</span>
                      <p className="modal-flow-detail">{step.detail}</p>
                    </div>
                  ))}
                </div>
              )}

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  flexWrap: 'wrap',
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--gray)',
                }}
              >
                <div className="chip-list">
                  {activeProject.tech.map((item) => (
                    <span key={item} className="schema-chip">
                      {item}
                    </span>
                  ))}
                </div>

                {activeProject.repoUrl && (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-mono btn-mono-dark"
                  >
                    {ui.projects.openRepoBtn} <ExternalLink size={13} strokeWidth={1.75} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
