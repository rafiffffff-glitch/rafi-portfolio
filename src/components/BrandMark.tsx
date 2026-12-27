interface BrandMarkProps {
  size?: number;
  inverted?: boolean;
}

/**
 * Geometric dot-matrix "R" brand mark inspired by the Datalane dot-matrix identity.
 */
export function BrandMark({ size = 28, inverted = false }: BrandMarkProps) {
  const bg = inverted ? '#FFFFFF' : '#2E23FF';
  const dot = inverted ? '#2E23FF' : '#FFFFFF';

  const dots: Array<[number, number]> = [
    [9, 7],
    [15.5, 7],
    [21.5, 9],
    [9, 13.2],
    [22, 14.5],
    [9, 19.4],
    [15.5, 18.2],
    [9, 25.4],
    [21.5, 24.8],
  ];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0, display: 'block' }}
    >
      <rect width="32" height="32" fill={bg} />
      {dots.map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="2.55" fill={dot} />
      ))}
    </svg>
  );
}

/**
 * Halftone dot-matrix globe SVG used on the Cobalt Contact finale section.
 */
export function DotMatrixGlobe() {
  const circles: Array<{ cx: number; cy: number; r: number; opacity: number }> = [];
  const center = 60;
  const radius = 48;
  const step = 6.5;

  for (let y = 10; y <= 110; y += step) {
    for (let x = 10; x <= 110; x += step) {
      const dx = x - center;
      const dy = y - center;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist <= radius) {
        const nx = dx / radius;
        const ny = dy / radius;
        const lon = Math.atan2(nx, Math.sqrt(Math.max(0.01, 1 - nx * nx - ny * ny)));
        const lat = Math.asin(Math.max(-1, Math.min(1, ny)));
        // Stylized meridian / continent-inspired density wave
        const wave =
          Math.sin(lon * 3.1 + 0.5) * Math.cos(lat * 2.4 - 0.3) +
          0.45 * Math.cos(lon * 5.2 - lat * 3.0);
        const onContinent = wave > 0.12;
        const onGrid = Math.abs(Math.sin(lat * 4)) < 0.08 || Math.abs(Math.sin(lon * 4)) < 0.08;
        if (onContinent) {
          circles.push({ cx: x, cy: y, r: 2.35, opacity: 0.98 });
        } else if (onGrid) {
          circles.push({ cx: x, cy: y, r: 1.05, opacity: 0.45 });
        } else {
          circles.push({ cx: x, cy: y, r: 0.75, opacity: 0.2 });
        }
      }
    }
  }

  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" width="118" height="118">
      <circle cx="60" cy="60" r="51" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
      {circles.map((c, idx) => (
        <circle key={idx} cx={c.cx} cy={c.cy} r={c.r} fill="#FFFFFF" opacity={c.opacity} />
      ))}
    </svg>
  );
}
