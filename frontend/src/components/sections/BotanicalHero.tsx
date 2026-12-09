import { ModaAustralLogo } from '@/components/ui/ModaAustralLogo';

interface BotanicalHeroProps {
  scrollY: number;
  heroTagline: string;
  heroSubtext: string;
}

export function BotanicalHero({
  scrollY,
  heroTagline,
  heroSubtext,
}: BotanicalHeroProps) {
  const clampedY = Math.min(scrollY, 850);
  const bgTranslate = Math.round(clampedY * 0.18);
  const contentOpacity = Math.max(0.22, 1 - clampedY / 800).toFixed(3);

  return (
    <section
      id="inicio"
      aria-label="Portada Moda Austral"
      className="relative min-h-[92vh] w-full overflow-hidden bg-[#171E10] px-4 pt-32 pb-20 sm:px-8 sm:pt-40 sm:pb-24"
    >
      {/* Fotografía Real en Alta Definición 2400px del interior botánico de la tienda */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 will-change-transform"
        style={{
          transform: `translate3d(0, ${bgTranslate}px, 0)`,
        }}
      >
        <img
          src="/images/drive/hero-coleccion-botanica.jpg"
          alt=""
          fetchPriority="high"
          decoding="async"
          className="hd-photo object-center"
        />
        {/* Gradiente multicapa calibrado para contraste AAA de elementos blancos superpuestos luciendo los tonos botánicos de las prendas */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,22,11,0.74) 0%, rgba(18,24,12,0.48) 44%, rgba(18,24,12,0.64) 78%, rgba(16,22,11,0.90) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 46%, rgba(16,22,11,0.56) 0%, rgba(16,22,11,0.16) 62%, rgba(16,22,11,0.48) 100%)',
          }}
        />
      </div>

      {/* Grupo Central con Proximidad Gestalt clara: Identidad -> Propuesta -> Acciones */}
      <div
        className="relative z-10 mx-auto flex min-h-[68vh] max-w-5xl flex-col items-center justify-center text-center"
        style={{ opacity: contentOpacity }}
      >
        {/* Píldora superpuesta de alto contraste */}
        <span className="font-acumin mb-6 inline-flex items-center gap-2 rounded-full border border-white/65 bg-[#141B0D]/80 px-4 py-1.5 text-xs font-normal tracking-[0.16em] uppercase text-white shadow-md backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[#ADB293]" aria-hidden="true" />
          Sede Lenca Km 32 · Sede Puerto Montt
        </span>

        {/* Logo Oficial 100% Blanco Protagonista */}
        <div className="mb-5 w-full max-w-[340px] sm:max-w-[500px] md:max-w-[580px]">
          <ModaAustralLogo
            ariaLabel="Moda Austral"
            className="mx-auto h-auto w-full text-white drop-shadow-[0_8px_28px_rgba(0,0,0,0.65)]"
          />
        </div>

        {/* Subtítulo y párrafo agrupados por Ley de Proximidad con alto contraste sobre el scrim */}
        <div className="max-w-xl space-y-2.5">
          <h1 className="font-acumin text-lg font-normal tracking-wide text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] sm:text-xl md:text-[22px]">
            {heroTagline}
          </h1>
          <p className="font-acumin text-[15px] font-light leading-relaxed text-white/95 drop-shadow-[0_1px_8px_rgba(0,0,0,0.6)] sm:text-[16px]">
            {heroSubtext}
          </p>
        </div>

        {/* Botones regulados por Ley de Fitts (min-h-54px, áreas cómodas y contraste nítido) */}
        <div className="mt-10 flex w-full max-w-md flex-col items-stretch justify-center gap-3.5 sm:max-w-none sm:w-auto sm:flex-row sm:items-center sm:gap-4">
          <a
            href="#consulta-foto"
            className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full bg-white px-8 py-3.5 text-[16px] font-medium text-[#171E10] shadow-[0_10px_28px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E8E9E4]"
          >
            <span>Consultar Prenda con Foto</span>
            <span aria-hidden="true">↓</span>
          </a>

          <a
            href="#sucursales"
            className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full border-2 border-white/85 bg-[#141B0D]/75 px-8 py-3.5 text-[16px] font-medium text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:border-[#ADB293] hover:bg-[#3D4C26]"
          >
            <span>Ver Ubicaciones en Mapa</span>
          </a>
        </div>

        <a
          href="#ofertas"
          aria-label="Bajar a ofertas disponibles"
          className="mt-12 inline-flex min-h-[44px] flex-col items-center justify-center gap-2 px-4 text-[11px] font-medium tracking-[0.2em] uppercase text-white/90 transition-colors hover:text-white"
        >
          <span>Explorar tienda</span>
          <span className="flex h-8 w-5 items-start justify-center rounded-full border border-white/75 bg-[#141B0D]/50 p-1">
            <span className="h-2 w-1 animate-bounce rounded-full bg-white" />
          </span>
        </a>
      </div>
    </section>
  );
}
