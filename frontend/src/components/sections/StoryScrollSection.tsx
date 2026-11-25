import { ModaAustralLogo } from '@/components/ui/ModaAustralLogo';
import { GrayImagePlaceholder } from '@/components/ui/GrayImagePlaceholder';

const STORY_CHAPTERS = [
  {
    number: '01',
    subtitle: 'El origen en Carretera Austral',
    title: 'Nacimos en la ruta costera de Lenca',
    body: 'Moda Austral comenzó como un espacio cercano en el kilómetro 33 de la Carretera Austral, pensado para que vecinas, familias y viajeros encontraran abrigo, calzado y vestuario noble a precios accesibles, alargando la vida útil de cada prenda.',
    placeholderLabel: 'Fotografía histórica · Sede Lenca',
  },
  {
    number: '02',
    subtitle: 'Selección consciente y precios justos',
    title: 'Calidad revisada prenda por prenda',
    body: 'Cada artículo que llega a nuestros percheros se selecciona cuidadosamente por su estado y durabilidad. Mantenemos campañas accesibles como percheros a $1.000 y promociones de 3 prendas por $10.000 para apoyar la economía del hogar sin sacrificar calidad.',
    placeholderLabel: 'Fotografía selección textil · Moda Austral',
  },
  {
    number: '03',
    subtitle: 'Del camino costero a la ciudad',
    title: 'Lenca y Puerto Montt unidos por la cercanía',
    body: 'Junto a nuestra casa matriz en Lenca sumamos nuestra sucursal urbana en Puerto Montt. Hoy puedes enviarnos desde esta misma página una foto de la prenda que buscas y nuestro equipo revisa ambos locales para confirmarte antes de que viajes.',
    placeholderLabel: 'Fotografía atención en sucursales',
  },
] as const;

export function StoryScrollSection() {
  return (
    <section
      id="historia"
      aria-labelledby="historia-heading"
      className="relative scroll-mt-20 bg-[#2B361B] py-20 text-white sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Columna Izquierda Sticky */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div data-reveal className="scroll-reveal-rise">
                <ModaAustralLogo className="mb-6 h-16 w-auto text-white" />

                <span className="font-acumin block text-xs tracking-[0.18em] uppercase text-[#ADB293]">
                  Nuestra Identidad · Sur de Chile
                </span>

                <h2
                  id="historia-heading"
                  className="font-acumin mt-2 text-3xl font-normal text-white sm:text-5xl"
                >
                  La Historia de Moda Austral
                </h2>

                <p className="font-acumin mt-5 text-[17px] font-light leading-relaxed text-white/85">
                  Creemos en una moda circular honesta y accesible. Recuperamos prendas con historia para que vuelvan a abrigar hogares en Lenca y Puerto Montt.
                </p>

                <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-[#ADB293]/30 pt-8">
                  <div>
                    <dt className="font-acumin text-xs tracking-[0.16em] uppercase text-[#ADB293]">
                      Presencia Local
                    </dt>
                    <dd className="font-numeric mt-1 text-2xl font-medium text-white sm:text-3xl">
                      2 Sucursales
                    </dd>
                    <span className="font-acumin text-sm font-light text-white/75">
                      Lenca y Puerto Montt
                    </span>
                  </div>
                  <div>
                    <dt className="font-acumin text-xs tracking-[0.16em] uppercase text-[#ADB293]">
                      Sello Textil
                    </dt>
                    <dd className="font-numeric mt-1 text-2xl font-medium text-white sm:text-3xl">
                      100% Circular
                    </dd>
                    <span className="font-acumin text-sm font-light text-white/75">
                      Prendas seleccionadas
                    </span>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {/* Columna Derecha — Capítulos con recuadros grises limpios */}
          <div className="space-y-20 lg:col-span-7 lg:space-y-24">
            {STORY_CHAPTERS.map((chapter) => (
              <article key={chapter.number}>
                <div
                  data-reveal
                  className="scroll-reveal-mask overflow-hidden rounded-[20px]"
                >
                  <GrayImagePlaceholder
                    label={chapter.placeholderLabel}
                    aspectClassName="aspect-[16/10]"
                    className="!bg-[#787C75] !text-white"
                  />
                </div>

                <div data-reveal className="scroll-reveal-rise mt-7">
                  <div className="flex items-baseline gap-4">
                    <span className="font-numeric text-xs tracking-[0.2em] text-[#ADB293]">
                      CAPÍTULO {chapter.number} · {chapter.subtitle.toUpperCase()}
                    </span>
                    <span className="h-[1px] flex-1 bg-[#ADB293]/30" aria-hidden="true" />
                  </div>

                  <h3 className="font-acumin mt-3 text-2xl font-normal text-white sm:text-4xl">
                    {chapter.title}
                  </h3>

                  <p className="font-acumin mt-3 text-[17px] font-light leading-relaxed text-white/85">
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
