export type SymbolProps = {
  /** Tamanho em px do quadrado que contém o símbolo. */
  size?: number;
  /** Cor de fundo (tile). Use "transparent" para usar só os nós. */
  bg?: string;
  /** Cor dos nós. */
  fg?: string;
  /** Raio do fundo — combine com o token radius em uso (0, 4, 8, 12, 20 ou "50%"). */
  radius?: number | string;
  className?: string;
};

/**
 * O símbolo NODRA: 4 nós conectados a um centro.
 * Único mark oficial da marca — nunca redesenhar, só recolorir dentro dos
 * colorways definidos no design system (ver README § Cor).
 */
export function Symbol({
  size = 24,
  bg = '#C6FF00',
  fg = '#0B0D0E',
  radius = 6,
  className,
}: SymbolProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="NODRA"
    >
      <rect width="100" height="100" rx={radius} fill={bg} />
      <circle cx="38" cy="38" r="8" fill={fg} />
      <circle cx="62" cy="38" r="8" fill={fg} />
      <circle cx="38" cy="62" r="8" fill={fg} />
      <circle cx="62" cy="62" r="8" fill={fg} />
      <circle cx="50" cy="50" r="13" fill={fg} />
      <circle cx="50" cy="50" r="5" fill={bg} />
    </svg>
  );
}
