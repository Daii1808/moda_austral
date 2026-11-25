import type { BranchId } from '@/types/platform';
import { BRANCHES, STORE_SOCIALS } from '@/data/platformStore';
import { ModaAustralLogo } from '@/components/ui/ModaAustralLogo';

interface BranchesAndSocialSectionProps {
  onSelectBranchForPhoto: (branch: BranchId) => void;
  onQuickRoleLogin: (email: string) => void;
}

const SOCIAL_CHANNELS = [
  {
    platform: 'WhatsApp Tienda',
    handle: STORE_SOCIALS.whatsappDisplay,
    detail: 'Consultas rápidas sobre horarios, ubicación y disponibilidad',
    href: `https://wa.me/${STORE_SOCIALS.whatsappNumber}`,
  },
  {
    platform: 'Instagram Oficial',
    handle: STORE_SOCIALS.instagramHandle,
    detail: 'Novedades de percheros Todo a $1.000 y packs 3 x $10.000',
    href: STORE_SOCIALS.instagramUrl,
  },
  {
    platform: 'TikTok',
    handle: STORE_SOCIALS.tiktokHandle,
    detail: 'Recorridos en tienda por Lenca y Puerto Montt',
    href: STORE_SOCIALS.tiktokUrl,
  },
  {
    platform: 'Facebook',
    handle: STORE_SOCIALS.facebookName,
    detail: 'Avisos comunitarios y horarios especiales de fin de semana',
    href: STORE_SOCIALS.facebookUrl,
  },
] as const;

export function BranchesAndSocialSection({
  onSelectBranchForPhoto,
  onQuickRoleLogin,
}: BranchesAndSocialSectionProps) {
  return (
    <>
      {/* SECCIÓN UBICACIÓN DE AMBAS SUCURSALES CON MAPAS INTERACTIVOS EN VIVO */}
      <section
        id="sucursales"
        aria-labelledby="sucursales-heading"
        className="scroll-mt-20 border-t border-[#ADB293]/55 bg-[#E8E9E4] py-20 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div
            data-reveal
            className="scroll-reveal-rise mb-14 flex flex-col justify-between gap-4 border-b border-[#ADB293]/60 pb-7 md:flex-row md:items-end"
          >
            <div>
              <span className="font-acumin block text-xs font-normal tracking-[0.18em] uppercase text-[#46562D]">
                Ubicación de nuestras tiendas
              </span>
              <h2
                id="sucursales-heading"
                className="font-acumin mt-2 text-3xl font-normal text-[#1E2616] sm:text-5xl"
              >
                Cómo Llegar a Sede Lenca y Sede Puerto Montt
              </h2>
            </div>
            <p className="font-acumin max-w-md text-[16px] font-light text-[#1E2616]/80">
              Revisa directamente en el mapa dónde se ubica cada sucursal y sus horarios de atención.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-12">
            {BRANCHES.map((branch) => (
              <article key={branch.id} className="flex flex-col">
                {/* Mapa Interactivo Embebido de la Sucursal */}
                <div
                  data-reveal
                  className="scroll-reveal-mask aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-[#ADB293]/75 bg-[#CECFD0]"
                >
                  <iframe
                    src={branch.mapEmbedUrl}
                    title={`Mapa de ubicación ${branch.name}`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                    allowFullScreen
                  />
                </div>

                <div data-reveal className="scroll-reveal-rise mt-7 flex flex-1 flex-col">
                  <span className="font-acumin text-xs font-normal tracking-[0.16em] uppercase text-[#46562D]">
                    {branch.badge}
                  </span>
                  <h3 className="font-acumin mt-1 text-3xl font-normal text-[#1E2616] sm:text-4xl">
                    {branch.name}
                  </h3>

                  <p className="font-acumin mt-3 text-[17px] font-light leading-relaxed text-[#1E2616]/85">
                    {branch.reference}
                  </p>

                  <dl className="mt-6 space-y-3 border-y border-[#ADB293]/55 py-5 text-[16px]">
                    <div className="flex flex-col sm:flex-row sm:gap-3">
                      <dt className="min-w-[100px] font-normal text-[#1E2616]">Dirección:</dt>
                      <dd className="font-light text-[#1E2616]/85">{branch.address}</dd>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:gap-3">
                      <dt className="min-w-[100px] font-normal text-[#1E2616]">Horario:</dt>
                      <dd className="font-light text-[#1E2616]/85">{branch.schedule}</dd>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:gap-3">
                      <dt className="min-w-[100px] font-normal text-[#1E2616]">En tienda:</dt>
                      <dd className="font-light text-[#1E2616]/85">{branch.specialties}</dd>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-wrap items-center gap-3.5">
                    <a
                      href={branch.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#46562D] px-6 py-3 text-[15px] font-normal text-white transition-colors hover:bg-[#2B361B]"
                    >
                      <span>Abrir ruta en Google Maps</span>
                      <span aria-hidden="true">↗</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onSelectBranchForPhoto(branch.id)}
                      className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-[#46562D] px-5 py-3 text-[15px] font-normal text-[#46562D] transition-colors hover:bg-[#46562D]/10"
                    >
                      <span>Consultar a {branch.name}</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECCIÓN REDES SOCIALES Y WHATSAPP */}
      <section
        id="comunidad"
        aria-labelledby="comunidad-heading"
        className="scroll-mt-20 border-t border-[#ADB293]/55 bg-[#2B361B] py-20 text-white sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div data-reveal className="scroll-reveal-glide-left lg:col-span-5">
              <span className="font-acumin block text-xs font-normal tracking-[0.18em] uppercase text-[#ADB293]">
                Comunidad en tiempo real
              </span>
              <h2
                id="comunidad-heading"
                className="font-acumin mt-2 text-3xl font-normal text-white sm:text-5xl"
              >
                Redes Sociales y Contacto Directo
              </h2>
              <p className="font-acumin mt-4 text-[17px] font-light leading-relaxed text-white/85">
                Síguenos para enterarte cada vez que renovamos los percheros Todo a $1.000 y las promociones de 3 prendas por $10.000 en Lenca y Puerto Montt.
              </p>
            </div>

            <div
              data-reveal
              className="scroll-reveal-rise divide-y divide-[#ADB293]/30 border-y border-[#ADB293]/30 lg:col-span-7"
            >
              {SOCIAL_CHANNELS.map((ch) => (
                <a
                  key={ch.platform}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between gap-2 py-5 transition-colors hover:text-[#ADB293] sm:flex-row sm:items-center"
                >
                  <div>
                    <span className="font-acumin text-xs tracking-[0.16em] uppercase text-[#ADB293]">
                      {ch.platform}
                    </span>
                    <p className="font-numeric mt-0.5 text-xl font-normal text-white group-hover:text-white">
                      {ch.handle}
                    </p>
                    <p className="font-acumin text-sm font-light text-white/75">{ch.detail}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="self-start text-lg text-[#ADB293] transition-transform duration-300 group-hover:translate-x-1 sm:self-center"
                  >
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER MINIMALISTA CON LOGO OFICIAL BLANCO INTACTO */}
      <footer className="bg-[#1E2616] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-8 border-b border-[#ADB293]/25 pb-10 md:flex-row md:items-center">
            <div className="max-w-sm">
              <ModaAustralLogo className="h-14 w-auto text-white" />
              <p className="font-acumin mt-3 text-[15px] font-light text-white/75">
                Moda circular y reutilización textil en Carretera Austral Km 32 (Lenca) y Torre Campanario Of. 306 (Puerto Montt).
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-acumin text-xs tracking-[0.16em] uppercase text-[#ADB293]">
                Acceso Directo a Perfiles
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onQuickRoleLogin('admin@modaaustral.cl')}
                  className="cursor-pointer rounded-full border border-[#ADB293]/40 px-3.5 py-1.5 text-xs font-normal text-white transition-colors hover:border-[#ADB293] hover:bg-[#46562D]"
                >
                  Dueña · Adriana
                </button>
                <button
                  type="button"
                  onClick={() => onQuickRoleLogin('vendedora@modaaustral.cl')}
                  className="cursor-pointer rounded-full border border-[#ADB293]/40 px-3.5 py-1.5 text-xs font-normal text-white transition-colors hover:border-[#ADB293] hover:bg-[#46562D]"
                >
                  Caja Sede Lenca
                </button>
                <button
                  type="button"
                  onClick={() => onQuickRoleLogin('puertomontt@modaaustral.cl')}
                  className="cursor-pointer rounded-full border border-[#ADB293]/40 px-3.5 py-1.5 text-xs font-normal text-white transition-colors hover:border-[#ADB293] hover:bg-[#46562D]"
                >
                  Caja Sede Puerto Montt
                </button>
                <button
                  type="button"
                  onClick={() => onQuickRoleLogin('cliente1@gmail.com')}
                  className="cursor-pointer rounded-full border border-[#ADB293]/40 px-3.5 py-1.5 text-xs font-normal text-white transition-colors hover:border-[#ADB293] hover:bg-[#46562D]"
                >
                  Perfil Cliente
                </button>
              </div>
            </div>
          </div>

          <div className="font-numeric mt-7 flex flex-col justify-between gap-2 text-xs font-light text-white/60 sm:flex-row">
            <span>© {new Date().getFullYear()} Moda Austral · Lenca y Puerto Montt, Chile.</span>
            <span>WhatsApp: {STORE_SOCIALS.whatsappDisplay} · Instagram: {STORE_SOCIALS.instagramHandle}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
