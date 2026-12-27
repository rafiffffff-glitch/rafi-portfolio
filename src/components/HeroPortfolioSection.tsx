import { useState, type MouseEvent } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { BENTO_PILLARS, PROFILE, type BentoPillar } from '../data/portfolio';

interface HeroPortfolioSectionProps {
  onOpenProject: (projectId: string) => void;
}

function BentoDiagram({
  type,
  inverted,
}: {
  type: BentoPillar['diagram'];
  inverted?: boolean;
}) {
  const stroke = inverted ? '#FFFFFF' : '#2E23FF';
  const subtle = inverted ? 'rgba(255,255,255,0.28)' : 'rgba(46,35,255,0.22)';
  const fill = inverted ? '#FFFFFF' : '#2E23FF';

  if (type === 'ecg-wave') {
    return (
      <svg viewBox="0 0 240 100" fill="none" aria-hidden="true">
        <line x1="8" y1="25" x2="232" y2="25" stroke={subtle} strokeWidth="1" strokeDasharray="2 3" />
        <line x1="8" y1="55" x2="232" y2="55" stroke={subtle} strokeWidth="1" />
        <line x1="8" y1="82" x2="232" y2="82" stroke={subtle} strokeWidth="1" strokeDasharray="2 3" />
        <path
          d="M8 55 L42 55 L50 47 L58 55 L68 55 L74 63 L81 18 L89 77 L97 55 L112 55 L122 42 L134 55 L154 55 L161 61 L167 28 L175 72 L183 55 L202 55 L210 48 L218 55 L232 55"
          stroke={stroke}
          strokeWidth="1.75"
          strokeLinejoin="miter"
        />
        <circle cx="81" cy="18" r="3" fill={fill} />
        <circle cx="167" cy="28" r="3" fill={fill} />
        <text x="10" y="16" fill={stroke} fontFamily="Geist Mono, monospace" fontSize="8">
          MIT-BIH · 109K BEATS
        </text>
        <text x="10" y="95" fill={stroke} fontFamily="Geist Mono, monospace" fontSize="8">
          LEAD II / RESNET1D + BIGRU
        </text>
      </svg>
    );
  }

  if (type === 'calibration-funnel') {
    return (
      <svg viewBox="0 0 240 100" fill="none" aria-hidden="true">
        {/* Wireframe perspective calibration funnel matching Datalane bento visual */}
        <ellipse cx="48" cy="50" rx="11" ry="22" stroke={stroke} strokeWidth="1.2" />
        <ellipse cx="96" cy="50" rx="14" ry="28" stroke={stroke} strokeWidth="1.1" opacity="0.85" />
        <ellipse cx="152" cy="50" rx="18" ry="36" stroke={stroke} strokeWidth="1.2" />
        <ellipse cx="204" cy="50" rx="9" ry="18" stroke={stroke} strokeWidth="1.2" strokeDasharray="2 2" />
        <line x1="48" y1="28" x2="152" y2="14" stroke={stroke} strokeWidth="1" />
        <line x1="48" y1="72" x2="152" y2="86" stroke={stroke} strokeWidth="1" />
        <line x1="152" y1="14" x2="204" y2="32" stroke={stroke} strokeWidth="1" />
        <line x1="152" y1="86" x2="204" y2="68" stroke={stroke} strokeWidth="1" />
        <circle cx="48" cy="50" r="2.6" fill={fill} />
        <circle cx="152" cy="50" r="3" fill={fill} />
        <circle cx="204" cy="50" r="2.6" fill={fill} />
        <text x="8" y="94" fill={stroke} fontFamily="Geist Mono, monospace" fontSize="7.5">
          RAW LOGITS
        </text>
        <text x="150" y="94" fill={stroke} fontFamily="Geist Mono, monospace" fontSize="7.5">
          TEMP. SCALED
        </text>
      </svg>
    );
  }

  if (type === 'workflow-matrix') {
    const rects = [
      { x: 14, y: 18, w: 54, h: 24, filled: false },
      { x: 92, y: 12, w: 58, h: 24, filled: true },
      { x: 92, y: 50, w: 58, h: 24, filled: false },
      { x: 174, y: 31, w: 52, h: 24, filled: true },
    ];
    return (
      <svg viewBox="0 0 240 100" fill="none" aria-hidden="true">
        <path d="M68 30 L80 30 L80 24 L92 24" stroke={stroke} strokeWidth="1.2" />
        <path d="M68 30 L80 30 L80 62 L92 62" stroke={stroke} strokeWidth="1.2" />
        <path d="M150 24 L162 24 L162 43 L174 43" stroke={stroke} strokeWidth="1.2" />
        <path d="M150 62 L162 62 L162 43 L174 43" stroke={stroke} strokeWidth="1.2" />
        {rects.map((r, i) => (
          <g key={i}>
            <rect
              x={r.x}
              y={r.y}
              width={r.w}
              height={r.h}
              fill={r.filled ? fill : 'none'}
              stroke={stroke}
              strokeWidth="1.2"
            />
            <circle cx={r.x + r.w} cy={r.y + r.h / 2} r="2.2" fill={fill} />
          </g>
        ))}
        <text x="14" y="92" fill={stroke} fontFamily="Geist Mono, monospace" fontSize="7.5">
          REACT / GEMINI / CHAINED NODES
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 240 100" fill="none" aria-hidden="true">
      {/* Stacked isometric security planes */}
      {[0, 1, 2, 3].map((layer) => {
        const yOff = 18 + layer * 16;
        const opacity = 0.4 + layer * 0.2;
        return (
          <polygon
            key={layer}
            points={`120,${yOff} 188,${yOff + 14} 120,${yOff + 28} 52,${yOff + 14}`}
            fill={layer === 3 ? fill : 'none'}
            fillOpacity={layer === 3 ? 0.14 : 0}
            stroke={stroke}
            strokeWidth="1.2"
            opacity={opacity}
          />
        );
      })}
      <circle cx="120" cy="79" r="3" fill={fill} />
      <line x1="120" y1="18" x2="120" y2="79" stroke={stroke} strokeWidth="1" strokeDasharray="2 3" />
      <text x="10" y="94" fill={stroke} fontFamily="Geist Mono, monospace" fontSize="7.5">
        CF TUNNEL · UFW · FAIL2BAN · 2FA
      </text>
    </svg>
  );
}

export function HeroPortfolioSection({ onOpenProject }: HeroPortfolioSectionProps) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * -14, y: ny * -10 });
  };

  const handleMouseLeave = () => setParallax({ x: 0, y: 0 });

  return (
    <section id="portofolio" aria-label="Portfolio overview">
      <div
        className="hero-canvas has-grain"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Architectural hairline grid + 4-point star nodes */}
        <div className="hero-grid-lines" aria-hidden="true">
          <div className="hero-grid-v" style={{ left: '20%' }} />
          <div className="hero-grid-v" style={{ left: '80%' }} />
          <div className="hero-grid-h" style={{ top: '24%' }} />
          <div className="hero-grid-h" style={{ top: '76%' }} />
          <span className="star-node" style={{ left: '20%', top: '24%' }} />
          <span className="star-node" style={{ left: '80%', top: '24%' }} />
          <span className="star-node" style={{ left: '20%', top: '76%' }} />
          <span className="star-node" style={{ left: '80%', top: '76%' }} />
        </div>

        {/* Constellation vector lines & monospace telemetry dots placed strictly outside text zones */}
        <svg
          className="hero-constellation"
          viewBox="0 0 1440 700"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
          style={{ transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)` }}
        >
          <path
            d="M78 230 L215 165 L288 395 L110 465 M1360 195 L1215 155 L1170 420 L1340 468 M215 165 L490 92 M1215 155 L955 88"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1"
          />
          {[
            { cx: 78, cy: 230, label: 'BANDUNG · 06°58\'S', align: 'start' as const },
            { cx: 72, cy: 345, label: 'MIT-BIH · 109K', align: 'start' as const },
            { cx: 110, cy: 465, label: 'CTF · CAC 2026', align: 'start' as const },
            { cx: 1360, cy: 195, label: 'TELKOM UNIV', align: 'end' as const },
            { cx: 1368, cy: 325, label: 'SPIS LAB · ID', align: 'end' as const },
            { cx: 1340, cy: 468, label: 'NEXTCLOUD · 2FA', align: 'end' as const },
            { cx: 215, cy: 165 },
            { cx: 490, cy: 92 },
            { cx: 955, cy: 88 },
            { cx: 1215, cy: 155 },
            { cx: 288, cy: 395 },
            { cx: 1170, cy: 420 },
          ].map((pt, i) => (
            <g key={i} className={pt.label ? 'constellation-labeled-node' : undefined}>
              <circle cx={pt.cx} cy={pt.cy} r={pt.label ? 3.5 : 2.1} fill="#FFFFFF" opacity="0.9" />
              {pt.label && (
                <text
                  x={pt.align === 'end' ? pt.cx - 10 : pt.cx + 10}
                  y={pt.cy + 3.5}
                  textAnchor={pt.align}
                  fill="rgba(255,255,255,0.8)"
                  fontFamily="Geist Mono, monospace"
                  fontSize="10"
                  letterSpacing="0.06em"
                  className="constellation-label"
                >
                  {pt.label}
                </text>
              )}
            </g>
          ))}
        </svg>

        <div className="hero-inner">
          <div className="hero-topbar">
            <span className="hero-coord">[01 / PORTOFOLIO · INDEX_2026]</span>
            <span className="hero-coord">BANDUNG, INDONESIA · OPEN TO INTERNSHIPS</span>
          </div>

          <div className="hero-center">
            <p className="hero-subintro">{PROFILE.heroSubIntro}</p>
            <h1 className="hero-title">Rafi Ihsan Santoso</h1>
            <p className="hero-role">{PROFILE.roleHeadline}</p>
            <div className="hero-actions">
              <a href="#projek" id="hero-cta-projects" className="btn-mono btn-mono-white">
                EXPLORE PROJECTS ↓
              </a>
              <a href="#contact" id="hero-cta-contact" className="btn-mono btn-mono-outline-white">
                GET IN TOUCH
              </a>
            </div>
          </div>

          <div className="hero-telemetry" role="list" aria-label="Portfolio key metrics">
            {PROFILE.heroTelemetry.map((metric) => (
              <div key={metric.label} className="telemetry-cell" role="listitem">
                <div className="telemetry-value">{metric.value}</div>
                <div className="telemetry-label">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Signature 4-Column Datalane Bento Strip */}
      <div className="bento-band has-grain">
        <div className="container">
          <div className="bento-header">
            <div>
              <span className="section-tag" style={{ color: 'rgba(255,255,255,0.85)' }}>
                [FEATURED_DISCIPLINES · 04]
              </span>
              <h2 className="bento-heading">Selected engineering focus areas</h2>
            </div>
            <a href="#projek" className="btn-mono btn-mono-outline-white">
              VIEW ALL 05 PROJECTS <ArrowDownRight size={14} strokeWidth={1.75} />
            </a>
          </div>

          <div className="bento-grid">
            {BENTO_PILLARS.map((pillar) => (
              <article
                key={pillar.code}
                className={`bento-card ${pillar.featured ? 'is-featured' : ''}`}
              >
                <div>
                  <div className="bento-card-code">{pillar.code}</div>
                  <h3 className="bento-card-title">{pillar.title}</h3>
                  <p className="bento-card-copy">{pillar.description}</p>
                  <button
                    type="button"
                    className={`btn-go-deeper ${pillar.featured ? 'btn-go-deeper-inverted' : ''}`}
                    onClick={() => onOpenProject(pillar.targetProjectId)}
                  >
                    go deeper
                  </button>
                </div>

                <div className="bento-card-visual">
                  <BentoDiagram type={pillar.diagram} inverted={pillar.featured} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
