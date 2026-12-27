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

  if (diagramKey === 'esp32-iot') {
    return (
      <svg
        viewBox="0 0 460 280"
        fill="none"
        role="img"
        aria-label="ESP32 power-gated smart trash bin sequential state-machine diagram"
        style={{ width: '100%', height: 'auto', maxHeight: 280 }}
      >
        <defs>
          <pattern id="iot-dots" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.9" fill="rgba(46,35,255,0.26)" />
          </pattern>
        </defs>
        <rect x="12" y="12" width="436" height="256" fill="#FFFFFF" stroke="#2E23FF" strokeWidth="1.5" />
        <rect x="12" y="12" width="436" height="256" fill="url(#iot-dots)" />

        {/* Header bar */}
        <line x1="12" y1="42" x2="448" y2="42" stroke="#2E23FF" strokeWidth="1" />
        <rect x="24" y="21" width="12" height="12" fill="#2E23FF" />
        <text x="44" y="31" fill="#2E23FF" fontFamily="Geist Mono, monospace" fontSize="9.5" fontWeight="600">
          ESP32_SMART_BIN / SEQUENTIAL_POWER_FSM
        </text>
        <rect x="348" y="20" width="88" height="15" fill="#EAE9FF" stroke="#2E23FF" strokeWidth="0.9" />
        <text x="357" y="30" fill="#2E23FF" fontFamily="Geist Mono, monospace" fontSize="7.8">
          WI-FI: ≤8S CAP
        </text>

        {/* Connector arrows between FSM nodes */}
        <line x1="138" y1="95" x2="162" y2="95" stroke="#2E23FF" strokeWidth="1.5" />
        <polygon points="162,95 156,91.5 156,98.5" fill="#2E23FF" />
        <line x1="296" y1="95" x2="320" y2="95" stroke="#2E23FF" strokeWidth="1.5" />
        <polygon points="320,95 314,91.5 314,98.5" fill="#2E23FF" />

        {/* Down arrow from S2 Inner to RTC Deep Sleep & feedback loop */}
        <path d="M379 130 L379 156" stroke="#2E23FF" strokeWidth="1.5" />
        <polygon points="379,158 375.5,152 382.5,152" fill="#2E23FF" />
        <path d="M268 189 L229 189 L229 133" stroke="#000000" strokeWidth="1.1" strokeDasharray="3 3" />
        <polygon points="229,131 225.5,137 232.5,137" fill="#000000" />
        <text
          x="221"
          y="233"
          textAnchor="middle"
          fill="#000000"
          fontFamily="Geist Mono, monospace"
          fontSize="6.7"
          fontWeight="600"
        >
          &gt;15cm / 10s → UNLOCK
        </text>

        {/* Node 01: Boot */}
        <rect x="24" y="60" width="114" height="70" fill="#FFFFFF" stroke="#000000" strokeWidth="1.3" />
        <rect x="24" y="60" width="114" height="19" fill="#000000" />
        <text x="32" y="73" fill="#FFFFFF" fontFamily="Geist Mono, monospace" fontSize="7.6">
          01 · BOOT
        </text>
        <text x="32" y="95" fill="#000000" fontFamily="Geist Mono, monospace" fontSize="7.2">
          stabilize power
        </text>
        <text x="32" y="108" fill="#2E23FF" fontFamily="Geist Mono, monospace" fontSize="7.1">
          NTP + TG active
        </text>
        <text x="32" y="121" fill="#565656" fontFamily="Geist Mono, monospace" fontSize="6.9">
          → Wi-Fi OFF
        </text>

        {/* Node 02: Front Sensor & Servo */}
        <rect x="162" y="60" width="134" height="70" fill="#2E23FF" stroke="#2E23FF" strokeWidth="1.3" />
        <text x="172" y="76" fill="rgba(255,255,255,0.85)" fontFamily="Geist Mono, monospace" fontSize="7.5">
          02 · S1 FRONT
        </text>
        <text x="172" y="95" fill="#FFFFFF" fontFamily="DM Sans, sans-serif" fontSize="10.8" fontWeight="700">
          3× Med ≤ 30 cm
        </text>
        <text x="172" y="110" fill="rgba(255,255,255,0.92)" fontFamily="Geist Mono, monospace" fontSize="7">
          servo +5°: 0°→75°
        </text>
        <text x="172" y="122" fill="rgba(255,255,255,0.8)" fontFamily="Geist Mono, monospace" fontSize="6.8">
          hold 3s → 0° detach
        </text>

        {/* Node 03: Inner Fill Sensor */}
        <rect x="320" y="60" width="116" height="70" fill="#EAE9FF" stroke="#2E23FF" strokeWidth="1.3" />
        <text x="328" y="76" fill="#2E23FF" fontFamily="Geist Mono, monospace" fontSize="7.5" fontWeight="600">
          03 · S2 INNER
        </text>
        <text x="328" y="95" fill="#000000" fontFamily="DM Sans, sans-serif" fontSize="10.5" fontWeight="700">
          3× Med ≤ 10 cm
        </text>
        <text x="328" y="110" fill="#2E23FF" fontFamily="Geist Mono, monospace" fontSize="7">
          LOCK + TG/Excel
        </text>
        <text x="328" y="122" fill="#565656" fontFamily="Geist Mono, monospace" fontSize="6.8">
          &gt;15cm → UNLOCK
        </text>

        {/* Node 04: RTC Deep Sleep */}
        <rect x="268" y="158" width="168" height="62" fill="#FFFFFF" stroke="#000000" strokeWidth="1.3" />
        <rect x="268" y="158" width="168" height="19" fill="#2E23FF" />
        <text x="278" y="171" fill="#FFFFFF" fontFamily="Geist Mono, monospace" fontSize="7.5">
          04 · RTC DEEP SLEEP
        </text>
        <text x="278" y="194" fill="#000000" fontFamily="Geist Mono, monospace" fontSize="7.5" fontWeight="600">
          22:00 – 06:00 WIB
        </text>
        <text x="278" y="208" fill="#565656" fontFamily="Geist Mono, monospace" fontSize="7">
          lock state persisted in RTC
        </text>

        {/* Left compact telemetry legend box */}
        <rect x="24" y="158" width="150" height="62" fill="#000000" />
        <text x="34" y="176" fill="#9DA0FF" fontFamily="Geist Mono, monospace" fontSize="7.2">
          POWER_POLICY: ALTERNATING
        </text>
        <text x="34" y="192" fill="#FFFFFF" fontFamily="Geist Mono, monospace" fontSize="7.1">
          • 1 subsystem active / turn
        </text>
        <text x="34" y="206" fill="#FFFFFF" fontFamily="Geist Mono, monospace" fontSize="7.1">
          • Wi-Fi retry capped @ 8s
        </text>

        <text x="24" y="250" fill="#2E23FF" fontFamily="Geist Mono, monospace" fontSize="8">
          POWER-GATED IOT · DUAL ULTRASONIC · TELEGRAM + EXCEL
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
