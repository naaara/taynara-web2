
interface GraficoProps {
  className?: string;
}

export function Estrela({ className = "" }: GraficoProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
    </svg>
  );
}

const ALTURAS = [
  6, 12, 20, 30, 22, 14, 26, 38, 28, 16, 10, 18, 32, 40, 30, 20, 12, 24, 34, 26, 14, 8,
  16, 28, 36, 24, 12, 20, 30, 18, 10, 6,
];

export function OndaSonora({ className = "" }: GraficoProps) {
  const largura = ALTURAS.length * 8;
  return (
    <svg
      viewBox={`0 0 ${largura} 40`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      {ALTURAS.map((h, i) => (
        <rect key={i} x={i * 8 + 2} y={(40 - h) / 2} width="3" height={h} rx="1.5" />
      ))}
    </svg>
  );
}

export function SeloCircular({ className = "" }: GraficoProps) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={className}>
      <defs>
        <path id="selo-circulo" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" />
      </defs>
      <circle cx="60" cy="60" r="58" fill="var(--color-creme)" />
      <circle cx="60" cy="60" r="53" fill="none" stroke="var(--color-noite)" strokeWidth="1" />
      <text
        fill="var(--color-noite)"
        fontFamily="var(--font-display)"
        fontSize="12.5"
        fontWeight="800"
        letterSpacing="2.6"
      >
        <textPath href="#selo-circulo">SONORA FM · NO AR · SONORA FM · NO AR ·</textPath>
      </text>
      <path
        transform="translate(46 46) scale(1.17)"
        fill="var(--color-violeta)"
        d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z"
      />
    </svg>
  );
}

export function Disco({ className = "" }: GraficoProps) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={className} fill="none">
      <circle cx="60" cy="60" r="59" fill="var(--color-indigo-fundo)" stroke="currentColor" strokeOpacity="0.35" />
      {[50, 42, 34, 26].map((r) => (
        <circle key={r} cx="60" cy="60" r={r} stroke="currentColor" strokeOpacity="0.18" />
      ))}
      <circle cx="60" cy="60" r="16" fill="var(--color-menta)" />
      <circle cx="60" cy="60" r="4" fill="var(--color-noite)" />
    </svg>
  );
}
