import { LOGO_LEAF_PATHS, LOGO_WORDMARK_PATHS } from '@/data/logoPaths';

interface ModaAustralLogoProps {
  className?: string;
  ariaLabel?: string;
}

/**
 * Renderiza el logotipo oficial intacto de `Logo Moda Austral.svg`
 * (hoja superior centrada sobre la firma Moda Austral, sin alterar su composición).
 */
export function ModaAustralLogo({
  className = '',
  ariaLabel = 'Moda Austral',
}: ModaAustralLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="195 115 1530 730"
      fill="none"
      role="img"
      aria-label={ariaLabel}
      className={className}
    >
      <g fill="currentColor">
        {LOGO_LEAF_PATHS.map((d, idx) => (
          <path key={`leaf-${idx}`} d={d} />
        ))}
        {LOGO_WORDMARK_PATHS.map((d, idx) => (
          <path key={`word-${idx}`} d={d} />
        ))}
      </g>
    </svg>
  );
}
