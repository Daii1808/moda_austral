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
  const bgTranslate = Math.round(clampedY * 0.2);
  const contentOpacity = Math.max(0.2, 1 - clampedY / 780).toFixed(3);

  return (
    <section
      id="inicio"
      aria-label="Portada Moda Austral"
      className="relative min-h-[92vh] w-full overflow-hidden bg-[#5A5E57] px-4 pt-28 pb-16 sm:px-8 sm:pt-36 sm:pb-24"
    >
      {/* Fondo gris neutro limpio para futura fotografía de portada + parallax suave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 will-change-transform"
        style={{
          transform: `translate3d(0, ${bgTranslate}px, 0)`,
        }}
      >
        <div className="h-full w-full bg-[#686C65]" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 44%, rgba(45,48,43,0.18) 0%, rgba(36,40,35,0.52) 100%)',
          }}
        />
      </div>

      {/* Contenido central: Logo 100% Blanco Protagonista + Subtítulo Acumin más contenido */}
      <div
        className="relative z-10 mx-auto flex min-h-[70vh] max-w-5xl flex-col items-center justify-center text-center"
        style={{ opacity: contentOpacity }}
      >
        <span className="font-acumin mb-6 inline-flex items-center gap-2 rounded-full border border-white/35 bg-black/20 px-4 py-1.5 text-xs tracking-[0.18em] uppercase text-white backdrop-blur-sm">
          Lenca · Carretera Austral y Puerto Montt
        </span>

        {/* Logo Oficial Grande 100% Blanco (Hoja arriba + Moda Austral abajo) */}
        <div className="mb-6 w-full max-w-[340px] sm:max-w-[500px] md:max-w-[600px]">
          <ModaAustralLogo
            ariaLabel="Moda Austral"
            className="mx-auto h-auto w-full text-white"
          />
        </div>

        {/* Subtítulo y párrafo en Acumin más pequeños para que el Logo predomine */}
        <h1 className="font-acumin max-w-2xl text-lg font-normal tracking-wide text-white sm:text-xl md:text-[22px]">
          {heroTagline}
        </h1>

        <p className="font-acumin mt-3 max-w-xl text-[15px] font-light leading-relaxed text-white/88 sm:text-[16px]">
          {heroSubtext}
        </p>

        {/* Botones de Acción */}
        <div className="mt-9 flex flex-col items-center gap-3.5 sm:flex-row">
          <a
            href="#consulta-foto"
            className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3 text-[15px] font-normal text-[#1E2616] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E8E9E4]"
          >
            <span>Consultar Prenda con Foto</span>
            <span aria-hidden="true">↓</span>
          </a>

          <a
            href="#sucursales"
            className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-white/60 bg-black/20 px-7 py-3 text-[15px] font-normal text-white backdrop-blur-sm transition-all duration-300 hover:bg-[#46562D] hover:border-[#46562D]"
          >
            <span>Ver Ubicaciones en Mapa</span>
          </a>
        </div>

        <a
          href="#ofertas"
          aria-label="Bajar a ofertas y contenido"
          className="mt-12 inline-flex flex-col items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-white/80 transition-colors hover:text-white"
        >
          <span>Deslizar</span>
          <span className="flex h-8 w-5 items-start justify-center rounded-full border border-white/55 p-1">
            <span className="h-2 w-1 animate-bounce rounded-full bg-white" />
          </span>
        </a>
      </div>
    </section>
  );
}
