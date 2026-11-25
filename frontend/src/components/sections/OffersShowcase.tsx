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
    <section id="ofertas" className="relative scroll-mt-20 bg-[#E8E9E4] pb-16 sm:pb-24">
      {/* Cinta informativa de promociones */}
      <div className="overflow-hidden border-y border-[#ADB293]/55 bg-[#F4F5F1] py-3.5">
        <div className="animate-marquee-slow font-numeric flex items-center gap-10 whitespace-nowrap text-sm tracking-[0.1em] uppercase text-[#46562D]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
            <span key={index} className="inline-flex items-center gap-10">
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#8592B4]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      {activeBanners.length > 0 && (
        <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-8 sm:pt-24">
          <div
            data-reveal
            className="scroll-reveal-rise mb-12 flex flex-col justify-between gap-4 border-b border-[#ADB293]/60 pb-7 md:flex-row md:items-end"
          >
            <div>
              {/* Encabezado en Acumin recto (sin cursiva) */}
              <span className="font-acumin block text-xs font-normal tracking-[0.18em] uppercase text-[#46562D]">
                Novedades en vitrina
              </span>
              <h2 className="font-acumin mt-2 text-3xl font-normal text-[#1E2616] sm:text-5xl">
                Ofertas Disponibles en Tienda
              </h2>
            </div>
            <p className="font-acumin max-w-md text-[16px] font-light text-[#1E2616]/80">
              Promociones activas en nuestras sucursales de Lenca y Puerto Montt, editables desde el panel de administración.
            </p>
          </div>

          <div className="space-y-14">
            {activeBanners.map((banner, index) => {
              const isReversed = index % 2 === 1;
              const targetBranch: BranchId =
                banner.branchScope === 'Puerto Montt' ? 'Puerto Montt' : 'Lenca';

              return (
                <article
                  key={banner.id}
                  className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
                >
                  {/* Espacio gris neutro (o imagen si Adriana sube un banner propio) */}
                  <div
                    data-reveal
                    className={`scroll-reveal-mask overflow-hidden rounded-[20px] lg:col-span-7 ${
                      isReversed ? 'lg:order-2' : ''
                    }`}
                  >
                    {banner.imageUrl ? (
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <img
                          src={banner.imageUrl}
                          alt={banner.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : (
                      <GrayImagePlaceholder
                        label={`Imagen referencial · ${banner.title}`}
                        aspectClassName="aspect-[16/10]"
                      />
                    )}
                  </div>

                  {/* Contenido en Acumin + precios rectos */}
                  <div
                    data-reveal
                    className={`${
                      isReversed
                        ? 'scroll-reveal-glide-left lg:order-1'
                        : 'scroll-reveal-glide-right'
                    } flex flex-col items-start lg:col-span-5`}
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-acumin text-xs font-normal tracking-wider uppercase text-[#46562D]">
                        {banner.badge}
                      </span>
                      <span className="text-xs text-[#1E2616]/45">·</span>
                      <span className="font-acumin text-xs tracking-wide uppercase text-[#1E2616]/65">
                        {banner.validUntil}
                      </span>
                    </div>

                    <h3 className="font-numeric mt-3 text-3xl font-semibold text-[#1E2616] sm:text-5xl">
                      {banner.title}
                    </h3>

                    <p className="font-acumin mt-4 text-[17px] font-light leading-relaxed text-[#1E2616]/85">
                      {banner.subtitle}
                    </p>

                    <button
                      type="button"
                      onClick={() => onConsultBanner(targetBranch, banner.title)}
                      className="mt-7 inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-full bg-[#46562D] px-6 py-3 text-[15px] font-normal text-white transition-all duration-300 hover:bg-[#2B361B]"
                    >
                      <span>Consultar disponibilidad</span>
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
