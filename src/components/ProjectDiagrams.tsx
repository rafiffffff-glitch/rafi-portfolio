import type { ProjectDiagramKey } from '../data/portfolio';

export function ProjectDiagram({ diagramKey }: { diagramKey: ProjectDiagramKey }) {
  if (diagramKey === 'focusmatrix') {
    return (
      <svg
        viewBox="0 0 460 280"
        fill="none"
        role="img"
        aria-label="FocusMatrix wireframe interface diagram showing calendar matrix and Gemini AI task assistant"
        style={{ width: '100%', height: 'auto', maxHeight: 280 }}
      >
        <rect x="12" y="12" width="436" height="256" fill="#FFFFFF" stroke="#2E23FF" strokeWidth="1.5" />
        {/* Window header bar */}
        <line x1="12" y1="42" x2="448" y2="42" stroke="#2E23FF" strokeWidth="1" />
        <rect x="24" y="21" width="12" height="12" fill="#2E23FF" />
        <text x="44" y="31" fill="#2E23FF" fontFamily="Geist Mono, monospace" fontSize="10" fontWeight="600">
          FOCUSMATRIX / WORKSPACE_V1
        </text>
        <rect x="352" y="20" width="84" height="15" fill="#EAE9FF" stroke="#2E23FF" strokeWidth="0.9" />
        <text x="360" y="30" fill="#2E23FF" fontFamily="Geist Mono, monospace" fontSize="8">
          GEMINI: READY
        </text>

        {/* Left task list column */}
        <rect x="24" y="56" width="146" height="196" fill="#F8F8FF" stroke="#2E23FF" strokeWidth="1" />
        <text x="34" y="74" fill="#2E23FF" fontFamily="Geist Mono, monospace" fontSize="8.5" fontWeight="600">
          TASK_QUEUE [04]
        </text>
        <line x1="24" y1="82" x2="170" y2="82" stroke="#2E23FF" strokeWidth="0.8" />
        {[
          { y: 94, label: '01 Train ECG Fold 5', active: true },
          { y: 126, label: '02 Ship Vite build', active: false },
          { y: 158, label: '03 Prep SPIS deck', active: false },
          { y: 190, label: '04 Review CTF notes', active: false },
        ].map((row) => (
          <g key={row.y}>
            <rect
              x="34"
              y={row.y}
              width="126"
              height="24"
              fill={row.active ? '#2E23FF' : '#FFFFFF'}
              stroke="#2E23FF"
              strokeWidth="0.9"
            />
            <text
              x="42"
              y={row.y + 15}
              fill={row.active ? '#FFFFFF' : '#000000'}
              fontFamily="Geist Mono, monospace"
              fontSize="8.2"
            >
              {row.label}
            </text>
          </g>
        ))}

        {/* Right calendar matrix */}
        <rect x="184" y="56" width="252" height="134" fill="#FFFFFF" stroke="#2E23FF" strokeWidth="1" />
        <text x="196" y="74" fill="#2E23FF" fontFamily="Geist Mono, monospace" fontSize="8.5" fontWeight="600">
          CALENDAR_MATRIX · 2026
        </text>
        <line x1="184" y1="82" x2="436" y2="82" stroke="#2E23FF" strokeWidth="0.8" />
        {[0, 1, 2, 3, 4].map((col) => (
          <line
            key={`c-${col}`}
            x1={184 + (col + 1) * 42}
            y1="82"
            x2={184 + (col + 1) * 42}
            y2="190"
            stroke="rgba(46,35,255,0.22)"
            strokeWidth="0.8"
          />
        ))}
        {[118, 154].map((ry) => (
          <line
            key={`r-${ry}`}
            x1="184"
            y1={ry}
            x2="436"
            y2={ry}
            stroke="rgba(46,35,255,0.22)"
            strokeWidth="0.8"
          />
        ))}
        {/* Highlighted schedule blocks */}
        <rect x="190" y="90" width="72" height="20" fill="#2E23FF" />
        <text x="196" y="103" fill="#FFFFFF" fontFamily="Geist Mono, monospace" fontSize="7.2">
          DEEP WORK
        </text>
        <rect x="274" y="126" width="114" height="20" fill="#EAE9FF" stroke="#2E23FF" strokeWidth="0.9" />
        <text x="280" y="139" fill="#2E23FF" fontFamily="Geist Mono, monospace" fontSize="7.2">
          SPIS RESEARCH SYNC
        </text>
        <rect x="316" y="162" width="108" height="20" fill="#000000" />
        <text x="322" y="175" fill="#FFFFFF" fontFamily="Geist Mono, monospace" fontSize="7.2">
          FIREBASE SYNC OK
        </text>

        {/* Bottom Gemini prompt bar */}
        <rect x="184" y="204" width="252" height="48" fill="#EAE9FF" stroke="#2E23FF" strokeWidth="1" />
        <text x="196" y="222" fill="#2E23FF" fontFamily="Geist Mono, monospace" fontSize="7.5" fontWeight="600">
          AI_ASSIST · @GOOGLE/GENAI
        </text>
        <rect x="196" y="229" width="184" height="14" fill="#FFFFFF" stroke="#2E23FF" strokeWidth="0.8" />
        <text x="202" y="239" fill="#565656" fontFamily="Geist Mono, monospace" fontSize="7">
          &gt; schedule milestone sprints...
        </text>
        <rect x="386" y="229" width="38" height="14" fill="#2E23FF" />
        <text x="394" y="239" fill="#FFFFFF" fontFamily="Geist Mono, monospace" fontSize="7">
          RUN
        </text>
      </svg>
    );
  }

  if (diagramKey === 'ai-workflow') {
    return (
      <svg
        viewBox="0 0 460 280"
        fill="none"
        role="img"
        aria-label="Node-based AI workflow graph prototype showing custom API nodes and dynamic model chaining"
        style={{ width: '100%', height: 'auto', maxHeight: 280 }}
      >
        {/* Subtle blueprint dot grid */}
        <defs>
          <pattern id="wf-dots" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.9" fill="rgba(46,35,255,0.28)" />
          </pattern>
        </defs>
        <rect x="12" y="12" width="436" height="256" fill="#FFFFFF" stroke="#2E23FF" strokeWidth="1.5" />
        <rect x="12" y="12" width="436" height="256" fill="url(#wf-dots)" />

        {/* Connections */}
        <path d="M138 92 C 166 92, 166 68, 194 68" stroke="#2E23FF" strokeWidth="1.5" />
        <path d="M138 92 C 166 92, 166 154, 194 154" stroke="#2E23FF" strokeWidth="1.5" />
        <path d="M312 68 C 334 68, 334 112, 348 112" stroke="#2E23FF" strokeWidth="1.5" />
        <path d="M312 154 C 334 154, 334 112, 348 112" stroke="#2E23FF" strokeWidth="1.5" />
        <path d="M253 190 L253 212 L348 212" stroke="#2E23FF" strokeWidth="1.2" strokeDasharray="3 3" />

        {/* Node 1: Input */}
        <rect x="28" y="60" width="110" height="64" fill="#FFFFFF" stroke="#000000" strokeWidth="1.3" />
        <rect x="28" y="60" width="110" height="19" fill="#000000" />
        <text x="36" y="73" fill="#FFFFFF" fontFamily="Geist Mono, monospace" fontSize="8">
          NODE_01 · INPUT
        </text>
        <text x="36" y="96" fill="#000000" fontFamily="Geist Mono, monospace" fontSize="7.5">
          prompt + context
        </text>
        <text x="36" y="110" fill="#565656" fontFamily="Geist Mono, monospace" fontSize="7">
          schema: json/text
        </text>
        <circle cx="138" cy="92" r="4" fill="#2E23FF" />

        {/* Node 2: Model A */}
        <rect x="194" y="34" width="118" height="68" fill="#2E23FF" stroke="#2E23FF" strokeWidth="1.3" />
        <text x="204" y="51" fill="rgba(255,255,255,0.8)" fontFamily="Geist Mono, monospace" fontSize="7.5">
          NODE_02 · MODEL_A
        </text>
        <text x="204" y="70" fill="#FFFFFF" fontFamily="DM Sans, sans-serif" fontSize="11.5" fontWeight="700">
          Reasoning Step
        </text>
        <text x="204" y="88" fill="rgba(255,255,255,0.85)" fontFamily="Geist Mono, monospace" fontSize="7">
          api: custom_endpoint
        </text>
        <circle cx="194" cy="68" r="4" fill="#FFFFFF" stroke="#2E23FF" strokeWidth="1.2" />
        <circle cx="312" cy="68" r="4" fill="#FFFFFF" stroke="#2E23FF" strokeWidth="1.2" />

        {/* Node 3: Model B */}
        <rect x="194" y="122" width="118" height="68" fill="#EAE9FF" stroke="#2E23FF" strokeWidth="1.3" />
        <text x="204" y="139" fill="#2E23FF" fontFamily="Geist Mono, monospace" fontSize="7.5" fontWeight="600">
          NODE_03 · MODEL_B
        </text>
        <text x="204" y="158" fill="#000000" fontFamily="DM Sans, sans-serif" fontSize="11.5" fontWeight="700">
          Router / Filter
        </text>
        <text x="204" y="176" fill="#565656" fontFamily="Geist Mono, monospace" fontSize="7">
          temp: 0.2 · chain: on
        </text>
        <circle cx="194" cy="154" r="4" fill="#2E23FF" />
        <circle cx="312" cy="154" r="4" fill="#2E23FF" />

        {/* Node 4: Output */}
        <rect x="348" y="80" width="84" height="64" fill="#FFFFFF" stroke="#000000" strokeWidth="1.3" />
        <rect x="348" y="80" width="84" height="19" fill="#2E23FF" />
        <text x="355" y="93" fill="#FFFFFF" fontFamily="Geist Mono, monospace" fontSize="7.5">
          OUTPUT
        </text>
        <text x="355" y="116" fill="#000000" fontFamily="Geist Mono, monospace" fontSize="7.2">
          merged_resp
        </text>
        <text x="355" y="130" fill="#2E23FF" fontFamily="Geist Mono, monospace" fontSize="7">
          [200 OK]
        </text>
        <circle cx="348" cy="112" r="4" fill="#2E23FF" />

        {/* Telemetry strip */}
        <rect x="348" y="196" width="84" height="32" fill="#000000" />
        <text x="356" y="210" fill="#FFFFFF" fontFamily="Geist Mono, monospace" fontSize="7">
          DYNAMIC
        </text>
        <text x="356" y="221" fill="#9DA0FF" fontFamily="Geist Mono, monospace" fontSize="7">
          CONFIG LOG
        </text>

        <text x="28" y="250" fill="#2E23FF" fontFamily="Geist Mono, monospace" fontSize="8">
          GRAPH_ENGINE · CUSTOM API KEYS · MULTI-MODEL CHAINING
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 460 280"
      fill="none"
      role="img"
      aria-label="Isometric layered security architecture diagram for self-hosted Nextcloud server"
      style={{ width: '100%', height: 'auto', maxHeight: 280 }}
    >
      <rect x="12" y="12" width="436" height="256" fill="#FFFFFF" stroke="#2E23FF" strokeWidth="1.5" />
      {/* 4 isometric defense-in-depth layers */}
      {[
        { y: 42, label: 'L1 · CLOUDFLARE TUNNEL (0 PORTS)', fill: '#2E23FF', fillOp: 0.92, text: '#2E23FF' },
        { y: 92, label: 'L2 · UFW + FAIL2BAN FIREWALL', fill: '#2E23FF', fillOp: 0.3, text: '#000000' },
        { y: 142, label: 'L3 · APACHE + 2FA AUTH GATE', fill: '#EAE9FF', fillOp: 0.95, text: '#000000' },
        { y: 192, label: 'L4 · NEXTCLOUD LOCAL STORAGE', fill: '#FFFFFF', fillOp: 1, text: '#2E23FF' },
      ].map((layer, idx) => (
        <g key={layer.label}>
          <polygon
            points={`175,${layer.y} 290,${layer.y + 22} 175,${layer.y + 44} 60,${layer.y + 22}`}
            fill={layer.fill}
            fillOpacity={layer.fillOp}
            stroke="#2E23FF"
            strokeWidth="1.3"
          />
          <line
            x1="290"
            y1={layer.y + 22}
            x2="314"
            y2={layer.y + 22}
            stroke="#2E23FF"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
          <circle cx="314" cy={layer.y + 22} r="2.8" fill="#2E23FF" />
          <text
            x="323"
            y={layer.y + 25}
            fill={layer.text}
            fontFamily="Geist Mono, monospace"
            fontSize="7.8"
            fontWeight="600"
          >
            {layer.label.split(' · ')[0]}
          </text>
          <text
            x="323"
            y={layer.y + 36}
            fill="#565656"
            fontFamily="Geist Mono, monospace"
            fontSize="6.7"
          >
            {idx === 0
              ? 'CF Tunnel · HTTPS'
              : idx === 1
                ? 'UFW + Fail2Ban'
                : idx === 2
                  ? 'Apache2 + TOTP 2FA'
                  : 'Private Nextcloud'}
          </text>
        </g>
      ))}
      <line x1="175" y1="30" x2="175" y2="236" stroke="#2E23FF" strokeWidth="1" strokeDasharray="3 3" />
      <circle cx="175" cy="30" r="3.5" fill="#000000" />
      <text x="26" y="254" fill="#2E23FF" fontFamily="Geist Mono, monospace" fontSize="8">
        DEFENSE-IN-DEPTH · ZERO ROUTER PORT EXPOSURE
      </text>
    </svg>
  );
}
