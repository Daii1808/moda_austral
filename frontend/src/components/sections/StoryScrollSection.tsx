import { ModaAustralLogo } from '@/components/ui/ModaAustralLogo';

const STORY_CHAPTERS = [
  {
    number: '01',
    subtitle: 'El origen en Carretera Austral',
    title: 'Nacimos en la ruta costera de Lenca',
    body: 'Moda Austral comenzó como un espacio cercano en el kilómetro 32 de la Carretera Austral, pensado para que vecinas, familias y viajeros encontraran abrigo, calzado y vestuario noble a precios accesibles, alargando la vida útil de cada prenda.',
    imageUrl: '/images/drive/historia-vitrina-botanica.jpg',
    imageAlt: 'Vitrina de Moda Austral con ilustración botánica pintada a mano',
    badge: 'Sede Lenca · Ruta 7 Km 32',
  },
  {
    number: '02',
    subtitle: 'Selección consciente y precios justos',
    title: 'Calidad revisada prenda por prenda',
    body: 'Cada artículo que llega a nuestros percheros se selecciona cuidadosamente por su estado y durabilidad. Mantenemos campañas permanentes como percheros Todo a $1.000 y promociones de 3 prendas por $10.000 para apoyar la economía del hogar sin sacrificar calidad.',
    imageUrl: '/images/drive/historia-interior-tienda.jpg',
    imageAlt: 'Interior en madera y percheros organizados de Moda Austral',
    badge: 'Curaduría Textil Circular',
  },
  {
    number: '03',
    subtitle: 'Del camino costero a la ciudad',
    title: 'Lenca y Puerto Montt unidos por la cercanía',
    body: 'Junto a nuestra casa matriz en Lenca sumamos nuestra sucursal en pleno centro de Puerto Montt (Torre Campanario Of. 306). Hoy puedes enviarnos desde esta misma página una foto de la prenda que buscas y nuestro equipo revisa ambos locales para confirmarte.',
    imageUrl: '/images/drive/historia-espejo-identidad.jpg',
    imageAlt: 'Espejo interior de Moda Austral con mensaje de bienvenida',
    badge: 'Dos Sedes en Los Lagos',
  },
] as const;

export function StoryScrollSection() {
  return (
    <section
      id="historia"
      aria-labelledby="historia-heading"
      className="relative scroll-mt-20 border-b border-white/15 bg-[#222B16] py-24 text-white sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Columna Izquierda Sticky — Delimitación clara Sección 03 */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div data-reveal className="scroll-reveal-rise">
                <div className="mb-6 inline-flex items-center gap-2.5">
                  <span className="font-numeric rounded-full bg-white px-3 py-0.5 text-xs font-semibold text-[#171E10]">
                    03
                  </span>
                  <span className="font-acumin text-xs font-medium tracking-[0.18em] uppercase text-[#DCE2CC]">
                    Nuestra Identidad · Sur de Chile
                  </span>
                </div>

                <ModaAustralLogo className="mb-5 h-16 w-auto text-white" />

                <h2
                  id="historia-heading"
                  className="font-acumin text-3xl font-normal text-white sm:text-5xl"
                >
                  La Historia de Moda Austral
                </h2>

                <p className="font-acumin mt-4 text-[17px] font-light leading-relaxed text-white/90">
                  Creemos en una moda circular honesta y accesible. Recuperamos prendas con historia para que vuelvan a abrigar hogares en Lenca y Puerto Montt.
                </p>

                <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-white/20 pt-8">
                  <div>
                    <dt className="font-acumin text-xs font-medium tracking-[0.16em] uppercase text-[#DCE2CC]">
                      Presencia Local
                    </dt>
                    <dd className="font-numeric mt-1 text-2xl font-semibold text-white sm:text-3xl">
                      2 Sucursales
                    </dd>
                    <span className="font-acumin text-sm font-light text-white/85">
                      Lenca y Puerto Montt
                    </span>
                  </div>
                  <div>
                    <dt className="font-acumin text-xs font-medium tracking-[0.16em] uppercase text-[#DCE2CC]">
                      Sello Textil
                    </dt>
                    <dd className="font-numeric mt-1 text-2xl font-semibold text-white sm:text-3xl">
                      100% Circular
                    </dd>
                    <span className="font-acumin text-sm font-light text-white/85">
                      Prendas seleccionadas
                    </span>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {/* Columna Derecha — Capítulos con fotografías HD reales y bordes redondeados uniformes (18px) */}
          <div className="space-y-16 lg:col-span-7 lg:space-y-24">
            {STORY_CHAPTERS.map((chapter) => (
              <article
                key={chapter.number}
                className="rounded-[24px] border border-white/15 bg-[#1A2211]/75 p-5 sm:p-7"
              >
                <div
                  data-reveal
                  className="scroll-reveal-mask hd-media-frame-dark"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={chapter.imageUrl}
                      alt={chapter.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="hd-photo transition-transform duration-700 hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#10160A]/90 via-[#10160A]/35 to-transparent"
                    />
                    <span className="absolute bottom-3.5 left-4 rounded-full border border-white/35 bg-[#141B0D]/85 px-3.5 py-1 text-xs font-medium tracking-wider uppercase text-white backdrop-blur-sm">
                      {chapter.badge}
                    </span>
                  </div>
                </div>

                {/* Proximidad Gestalt: subtítulo + título + cuerpo agrupados con jerarquía clara */}
                <div data-reveal className="scroll-reveal-rise mt-6">
                  <div className="flex items-center gap-3">
                    <span className="font-numeric text-xs font-semibold tracking-[0.18em] text-[#DCE2CC]">
                      CAPÍTULO {chapter.number} · {chapter.subtitle.toUpperCase()}
                    </span>
                    <span className="h-[1px] flex-1 bg-white/20" aria-hidden="true" />
                  </div>

                  <h3 className="font-acumin mt-2.5 text-2xl font-normal text-white sm:text-3xl">
                    {chapter.title}
                  </h3>

                  <p className="font-acumin mt-3 text-[17px] font-light leading-relaxed text-white/90">
                    {chapter.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
