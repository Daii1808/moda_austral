import type { OfferBanner, PhotoInquiry, UserAccount } from '@/types/platform';
import { STORE_SOCIALS } from '@/data/platformStore';
import { GrayImagePlaceholder } from '@/components/ui/GrayImagePlaceholder';

interface CustomerPortalProps {
  user: UserAccount;
  inquiries: PhotoInquiry[];
  banners: OfferBanner[];
  onGoToNewPhotoInquiry: () => void;
}

export function CustomerPortal({
  user,
  inquiries,
  banners,
  onGoToNewPhotoInquiry,
}: CustomerPortalProps) {
  const myInquiries = inquiries.filter(
    (inq) => inq.customerEmail.toLowerCase() === user.email.toLowerCase()
  );
  const activeOffers = banners.filter((b) => b.active);

  return (
    <main className="min-h-screen bg-[#E8E9E4] pt-24 pb-24 sm:pt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Cabecera limpia Cliente */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#ADB293]/70 pb-7 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-normal tracking-[0.16em] uppercase text-[#46562D]">
              Mi Cuenta · Moda Austral
            </p>
            <h1 className="font-editorial mt-2 text-3xl text-[#1E2616] sm:text-5xl">
              Hola, {user.name}
            </h1>
            <p className="mt-1 text-[16px] font-light text-[#1E2616]/75">
              Seguimiento de las fotografías enviadas a Sede Lenca y Sede Puerto Montt.
            </p>
          </div>

          <button
            type="button"
            onClick={onGoToNewPhotoInquiry}
            className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full bg-[#46562D] px-6 py-3 text-[15px] font-normal whitespace-nowrap text-[#E8E9E4] hover:bg-[#2B361B]"
          >
            + Nueva Consulta con Foto
          </button>
        </div>

        {/* Mis Consultas — Filas limpias sin tarjetas anidadas */}
        <section className="mt-10">
          <h2 className="font-editorial text-2xl text-[#1E2616] sm:text-3xl">
            Mis Consultas Enviadas ({myInquiries.length})
          </h2>

          {myInquiries.length === 0 ? (
            <div className="mt-6 border-y border-[#ADB293]/60 py-10">
              <p className="text-[17px] font-light text-[#1E2616]/80">
                Aún no tienes consultas registradas con {user.email}.
              </p>
            </div>
          ) : (
            <div className="mt-4 divide-y divide-[#ADB293]/60 border-b border-[#ADB293]/60">
              {myInquiries.map((inq) => (
                <article
                  key={inq.id}
                  className="grid grid-cols-1 gap-6 py-8 sm:grid-cols-12"
                >
                  <div className="sm:col-span-4 md:col-span-3">
                    {inq.imageUrl ? (
                      <img
                        src={inq.imageUrl}
                        alt="Mi referencia enviada"
                        className="aspect-square w-full max-w-[210px] rounded-xl object-cover"
                      />
                    ) : (
                      <div className="w-full max-w-[210px] overflow-hidden rounded-xl">
                        <GrayImagePlaceholder label="Referencia" aspectClassName="aspect-square" />
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col justify-between sm:col-span-8 md:col-span-9">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-normal uppercase whitespace-nowrap text-[#46562D]">
                          Sede {inq.branch} · Talla {inq.size} · {inq.dateLabel}
                        </span>
                        <span className="font-medium text-[#1E2616]">
                          {inq.status === 'disponible'
                            ? '✓ Disponible en tienda'
                            : inq.status === 'sin_stock'
                              ? 'Sin stock similar hoy'
                              : 'En revisión por la sucursal'}
                        </span>
                      </div>

                      <p className="mt-3 text-[17px] font-light text-[#1E2616]">
                        “{inq.description}”
                      </p>

                      {inq.replyMessage ? (
                        <div className="mt-4 border-l-2 border-[#46562D] pl-4">
                          <span className="text-xs font-normal uppercase text-[#46562D]">
                            Respuesta de {inq.repliedBy} ({inq.repliedAt})
                          </span>
                          <p className="mt-1 text-[16px] font-light text-[#1E2616]">
                            {inq.replyMessage}
                          </p>
                        </div>
                      ) : (
                        <p className="mt-3 text-sm font-light text-[#1E2616]/70">
                          La encargada de Sede {inq.branch} revisará los percheros y te responderá aquí.
                        </p>
                      )}
                    </div>

                    <div className="mt-5">
                      <a
                        href={`https://wa.me/${STORE_SOCIALS.whatsappNumber}?text=${encodeURIComponent(
                          `Hola Moda Austral, soy ${user.name}. Consulto por mi solicitud en Sede ${inq.branch} (${inq.description}).`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#46562D] px-5 py-2 text-sm font-normal text-[#46562D] hover:bg-[#46562D]/10"
                      >
                        <span>Coordinar retiro por WhatsApp</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Ofertas vigentes — Diseño abierto */}
        {activeOffers.length > 0 && (
          <section className="mt-14">
            <h2 className="font-editorial text-2xl text-[#1E2616] sm:text-3xl">
              Ofertas Vigentes en Tienda
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
              {activeOffers.map((offer) => (
                <article key={offer.id}>
                  {offer.imageUrl ? (
                    <img
                      src={offer.imageUrl}
                      alt={offer.title}
                      className="h-48 w-full rounded-2xl object-cover"
                    />
                  ) : (
                    <div className="overflow-hidden rounded-2xl">
                      <GrayImagePlaceholder label={offer.title} aspectClassName="aspect-[16/9]" />
                    </div>
                  )}
                  <span className="mt-3 block text-xs uppercase text-[#46562D]">
                    {offer.badge}
                  </span>
                  <h3 className="font-editorial mt-1 text-2xl text-[#1E2616]">
                    {offer.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] font-light text-[#1E2616]/80">
                    {offer.subtitle}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
