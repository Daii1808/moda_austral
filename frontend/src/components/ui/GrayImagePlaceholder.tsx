interface GrayImagePlaceholderProps {
  label?: string;
  aspectClassName?: string;
  className?: string;
}

/**
 * Espacio reservado en gris neutro limpio mientras se definen las fotografías definitivas.
 */
export function GrayImagePlaceholder({
  label = 'Espacio reservado para fotografía',
  aspectClassName = 'aspect-[16/10]',
  className = '',
}: GrayImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex w-full flex-col items-center justify-center bg-[#CECFD0] px-6 text-center text-[#4B4E49] ${aspectClassName} ${className}`}
    >
      <svg
        className="h-8 w-8 opacity-55"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <rect x="3" y="4" width="18" height="16" rx="2.5" />
        <circle cx="8.5" cy="9" r="1.5" />
        <path d="M21 15l-4.5-4.5a1.8 1.8 0 0 0-2.5 0L6 18" />
      </svg>
      <span className="font-acumin mt-2 text-xs tracking-wider uppercase opacity-75">
        {label}
      </span>
    </div>
  );
}
