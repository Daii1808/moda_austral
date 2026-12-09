import type { BranchId, OfferBanner } from '@/types/platform';
import { GrayImagePlaceholder } from '@/components/ui/GrayImagePlaceholder';

interface OffersShowcaseProps {
  banners: OfferBanner[];
  onConsultBanner: (branch: BranchId, bannerTitle: string) => void;
}

const MARQUEE_ITEMS = [
  'Todo a $1.000 en Percheros Seleccionados',
  'Promoción 3 Prendas por $10.000',
  'Sede Lenca · Carretera Austral Km 32',
  'Sede Puerto Montt · Torre Campanario Of. 306',
  'Consulta Disponibilidad con Foto',
];

export function OffersShowcase({ banners, onConsultBanner }: OffersShowcaseProps) {
  const activeBanners = banners.filter((b) => b.active);

  return (
    <section
      id="ofertas"
      aria-labelledby="ofertas-heading"
      className="relative scroll-mt-20 border-b border-[#C4C9B6] bg-[#E8E9E4] pb-24 sm:pb-32"
    >
      {/* Cinta informativa de alto contraste */}
      <div className="overflow-hidden border-b border-[#C4C9B6] bg-[#FAFAF7] py-3.5">
        <div className="animate-marquee-slow font-numeric flex items-center gap-10 whitespace-nowrap text-sm font-medium tracking-[0.08em] uppercase text-[#2F3B1D]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
            <span key={index} className="inline-flex items-center gap-10">
              <span>{item}</span>
              <span className="h-2 w-2 rounded-full bg-[#4A5778]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      {activeBanners.length > 0 && (
        <div className="mx-auto max-w-7xl px-4 pt-20 sm:px-8 sm:pt-28">
          {/* Delimitador claro de Sección 01 (Gestalt + Proximidad) */}
          <div
            data-reveal
            className="scroll-reveal-rise mb-12 flex flex-col justify-between gap-4 border-b-2 border-[#3D4C26]/25 pb-7 md:flex-row md:items-end"
          >
            <div>
              <div className="inline-flex items-center gap-2.5">
                <span className="font-numeric rounded-full bg-[#3D4C26] px-3 py-0.5 text-xs font-semibold text-white">
                  01
                </span>
                <span className="font-acumin text-xs font-medium tracking-[0.18em] uppercase text-[#2F3B1D]">
                  Novedades en vitrina
                </span>
              </div>
              <h2
                id="ofertas-heading"
                className="font-acumin mt-2.5 text-3xl font-normal text-[#171E10] sm:text-5xl"
              >
                Ofertas Disponibles en Tienda
              </h2>
            </div>
            <p className="font-acumin max-w-md text-[16px] font-normal leading-relaxed text-[#2A3320]">
              Promociones permanentes en nuestras sedes de Lenca y Puerto Montt para renovar vestuario a precios accesibles.
            </p>
          </div>

          {/* Bloques de Oferta delimitados por Región Común (Gestalt) sin tarjetas anidadas */}
          <div className="space-y-10 sm:space-y-12">
            {activeBanners.map((banner, index) => {
              const isReversed = index % 2 === 1;
              const targetBranch: BranchId =
                banner.branchScope === 'Puerto Montt' ? 'Puerto Montt' : 'Lenca';

              return (
                <article
                  key={banner.id}
                  className="grid grid-cols-1 items-center gap-8 rounded-[24px] border border-[#C2C8B2] bg-[#FAFAF7] p-5 shadow-[0_10px_30px_-14px_rgba(23,30,16,0.1)] sm:p-8 lg:grid-cols-12 lg:gap-12"
                >
                  {/* Fotografía HD con radio uniforme 18px y etiqueta superpuesta sobre gradiente oscuro */}
                  <div
                    data-reveal
                    className={`scroll-reveal-mask hd-media-frame lg:col-span-7 ${
                      isReversed ? 'lg:order-2' : ''
                    }`}
                  >
                    {banner.imageUrl ? (
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <img
                          src={banner.imageUrl}
                          alt={banner.title}
                          loading="lazy"
                          decoding="async"
                          className="hd-photo transition-transform duration-700 hover:scale-[1.03]"
                        />
                        {/* Gradiente inferior calibrado para contraste perfecto de la etiqueta superpuesta */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#12180C]/90 via-[#12180C]/45 to-transparent"
                        />
                        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-full border border-white/40 bg-[#171E10]/85 px-3.5 py-1 text-xs font-medium tracking-wider uppercase text-white backdrop-blur-sm">
                            {banner.branchScope}
                          </span>
                          <span className="text-xs font-medium text-white drop-shadow">
                            {banner.validUntil}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <GrayImagePlaceholder
                        label={`Imagen referencial · ${banner.title}`}
                        aspectClassName="aspect-[16/10]"
                      />
                    )}
                  </div>

                  {/* Información agrupada por Ley de Proximidad + CTA regulado por Ley de Fitts */}
                  <div
                    data-reveal
                    className={`${
                      isReversed
                        ? 'scroll-reveal-glide-left lg:order-1'
                        : 'scroll-reveal-glide-right'
                    } flex flex-col items-start lg:col-span-5`}
                  >
                    <span className="font-acumin text-xs font-medium tracking-[0.15em] uppercase text-[#3D4C26]">
                      {banner.badge}
                    </span>

                    <h3 className="font-numeric mt-2 text-3xl font-semibold text-[#171E10] sm:text-5xl">
                      {banner.title}
                    </h3>

                    <p className="font-acumin mt-4 text-[17px] font-light leading-relaxed text-[#242D1B]">
                      {banner.subtitle}
                    </p>

                    <button
                      type="button"
                      onClick={() => onConsultBanner(targetBranch, banner.title)}
                      className="mt-8 inline-flex min-h-[52px] cursor-pointer items-center gap-3 rounded-full bg-[#3D4C26] px-7 py-3.5 text-[15px] font-medium text-white shadow-sm transition-all duration-300 hover:bg-[#222B16]"
                    >
                      <span>Consultar por esta oferta</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
