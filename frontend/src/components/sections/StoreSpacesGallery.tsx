import { DRIVE_HD_GALLERY } from '@/data/platformStore';

interface StoreSpacesGalleryProps {
  onConsultCategory: (categoryTitle: string) => void;
}

/**
 * Sección 02 — Banco fotográfico real en Alta Definición desde Google Drive.
 * Aplica Gestalt (Región Común y Figura-Fondo sobre fondo #FAFAF7),
 * bordes redondeados uniformes (18px), gradientes oscuros calibrados para contraste AAA
 * en textos superpuestos y objetivos táctiles regulados por Ley de Fitts.
 */
export function StoreSpacesGallery({ onConsultCategory }: StoreSpacesGalleryProps) {
  return (
    <section
      id="espacios"
      aria-labelledby="espacios-heading"
      className="relative scroll-mt-20 border-b border-[#C4C9B6] bg-[#FAFAF7] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Encabezado estructurado de Sección 02 (Ley de Proximidad) */}
        <div
          data-reveal
          className="scroll-reveal-rise mb-12 flex flex-col justify-between gap-5 border-b-2 border-[#3D4C26]/20 pb-7 md:flex-row md:items-end"
        >
          <div>
            <div className="inline-flex items-center gap-2.5">
              <span className="font-numeric rounded-full bg-[#3D4C26] px-3 py-0.5 text-xs font-semibold text-white">
                02
              </span>
              <span className="font-acumin text-xs font-medium tracking-[0.18em] uppercase text-[#2F3B1D]">
                Recorrido visual en tienda
              </span>
            </div>
            <h2
              id="espacios-heading"
              className="font-acumin mt-2.5 text-3xl font-normal text-[#171E10] sm:text-5xl"
            >
              Qué Encontrarás en Nuestros Percheros
            </h2>
          </div>

          <p className="font-acumin max-w-md text-[16px] font-normal leading-relaxed text-[#2A3320]">
            Fotografías reales de nuestras líneas de vestuario, mezclilla, abrigo, calzado y accesorios que se renuevan semana a semana.
          </p>
        </div>

        {/* Mosaico editorial asimétrico 7/5 · 5/7 · 6/6 con imágenes HD nítidas */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-7">
          {DRIVE_HD_GALLERY.map((item, idx) => {
            const colSpanClass =
              idx === 0
                ? 'md:col-span-7'
                : idx === 1
                  ? 'md:col-span-5'
                  : idx === 2
                    ? 'md:col-span-5'
                    : idx === 3
                      ? 'md:col-span-7'
                      : 'md:col-span-6';

            return (
              <article
                key={item.id}
                data-reveal
                className={`scroll-reveal-mask hd-media-frame group h-[320px] sm:h-[380px] md:h-[420px] ${colSpanClass}`}
              >
                <div className="relative h-full w-full overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="hd-photo transition-transform duration-700 group-hover:scale-[1.03]"
                  />

                  {/* Gradiente multicapa de alto contraste para texto superpuesto */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(14,19,10,0.12) 0%, rgba(14,19,10,0.35) 48%, rgba(12,17,8,0.92) 100%)',
                    }}
                  />

                  {/* Contenido superpuesto con contraste AAA */}
                  <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-end sm:p-6">
                    <div className="max-w-md">
                      <span className="inline-block rounded-full border border-white/40 bg-[#171E10]/85 px-3 py-0.5 text-[11px] font-medium tracking-wider uppercase text-[#DCE2CC] backdrop-blur-sm">
                        {item.tag}
                      </span>
                      <h3 className="font-acumin mt-2 text-xl font-medium text-white drop-shadow sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="font-acumin mt-1 text-sm font-light leading-snug text-white/92">
                        {item.caption}
                      </p>
                    </div>

                    {/* Botón táctil regulado por Ley de Fitts (>= 46px alto) */}
                    <button
                      type="button"
                      onClick={() => onConsultCategory(item.title)}
                      className="inline-flex min-h-[46px] shrink-0 cursor-pointer items-center justify-center gap-2 self-start rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#171E10] shadow-md transition-colors hover:bg-[#E8E9E4] sm:self-end sm:text-sm"
                    >
                      <span>Consultar</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
