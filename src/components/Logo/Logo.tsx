interface LogoProps {
  size?: 'sm' | 'md';
}

export function Logo({ size = 'md' }: LogoProps) {
  const height = size === 'sm' ? 28 : 34;

  return (
    <svg
      height={height}
      viewBox="0 0 184 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="CloudXP"
      style={{ display: 'block', width: 'auto' }}
    >
      {/* Nuvem estilizada com raio de energia (XP) */}
      <path
        d="M27.5 29H12C8.13 29 5 25.87 5 22C5 18.42 7.69 15.47 11.16 15.05C12.31 10.98 16.05 8 20.5 8C25.75 8 30 12.25 30 17.5C30 17.85 29.98 18.2 29.94 18.54C32.25 19.35 33.9 21.55 33.9 24.13C33.9 26.82 31.72 29 29.03 29H27.5Z"
        fill="var(--aws-squid-ink)"
        stroke="var(--aws-orange)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M21.2 12.5L16.2 20H20.3L18.8 25.5L24.2 18H20L21.2 12.5Z"
        fill="var(--aws-orange)"
      />

      {/* Texto "Cloud" adaptável ao tema claro/escuro */}
      <text
        x="43"
        y="27"
        fill="var(--text-primary)"
        fontFamily="Poppins, system-ui, -apple-system, sans-serif"
        fontSize="22"
        fontWeight="700"
        letterSpacing="-0.5"
      >
        Cloud
      </text>

      {/* Texto "XP" em Laranja AWS */}
      <text
        x="111"
        y="27"
        fill="var(--aws-orange)"
        fontFamily="Poppins, system-ui, -apple-system, sans-serif"
        fontSize="22"
        fontWeight="700"
        letterSpacing="-0.5"
      >
        XP
      </text>

      {/* Pequena estrela de conquista acima do XP */}
      <path
        d="M148 8L149.7 11.4L153.5 11.9L150.7 14.6L151.4 18.4L148 16.6L144.6 18.4L145.3 14.6L142.5 11.9L146.3 11.4L148 8Z"
        fill="var(--aws-orange)"
      />
    </svg>
  );
}
