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
      {/* SECCIÓN 05: UBICACIÓN DE SUCURSALES — DELIMITADA EN FONDO ALABASTRO CLARO */}
      <section
        id="sucursales"
        aria-labelledby="sucursales-heading"
        className="scroll-mt-20 border-b border-[#C4C9B6] bg-[#FAFAF7] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div
            data-reveal
            className="scroll-reveal-rise mb-12 flex flex-col justify-between gap-4 border-b-2 border-[#3D4C26]/20 pb-7 md:flex-row md:items-end"
          >
            <div>
              <div className="inline-flex items-center gap-2.5">
                <span className="font-numeric rounded-full bg-[#3D4C26] px-3 py-0.5 text-xs font-semibold text-white">
                  05
                </span>
                <span className="font-acumin text-xs font-medium tracking-[0.18em] uppercase text-[#2F3B1D]">
                  Ubicación de nuestras tiendas
                </span>
              </div>
              <h2
                id="sucursales-heading"
                className="font-acumin mt-2.5 text-3xl font-normal text-[#171E10] sm:text-5xl"
              >
                Cómo Llegar a Sede Lenca y Sede Puerto Montt
              </h2>
            </div>
            <p className="font-acumin max-w-md text-[16px] font-normal leading-relaxed text-[#2A3320]">
              Revisa directamente en el mapa dónde se ubica cada sucursal y sus horarios de atención.
            </p>
          </div>

          {/* Dos Regiones Comunes Gestalt con botones simétricos en horizontal */}
          <div className="grid grid-cols-1 gap-10 xl:grid-cols-2 xl:gap-10">
            {BRANCHES.map((branch) => (
              <article
                key={branch.id}
                className="flex flex-col rounded-[24px] border border-[#C3C9B3] bg-[#EFF1EB] p-5 sm:p-7"
              >
                {/* Mapa con radio uniforme de 18px (.hd-media-frame) */}
                <div
                  data-reveal
                  className="scroll-reveal-mask hd-media-frame aspect-[16/10] w-full"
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

                <div data-reveal className="scroll-reveal-rise mt-6 flex flex-1 flex-col">
                  <span className="font-acumin text-xs font-semibold tracking-[0.15em] uppercase text-[#3D4C26]">
                    {branch.badge}
                  </span>
                  <h3 className="font-acumin mt-1 text-3xl font-normal text-[#171E10] sm:text-4xl">
                    {branch.name}
                  </h3>

                  <p className="font-acumin mt-2.5 mb-5 text-[16px] font-normal leading-relaxed text-[#242D1B]">
                    {branch.reference}
                  </p>

                  <div className="mt-auto">
                    <dl className="space-y-2.5 border-y border-[#BFC6AF] py-4 text-[16px]">
                      <div className="flex flex-col sm:flex-row sm:gap-3">
                        <dt className="min-w-[100px] font-medium text-[#171E10]">Dirección:</dt>
                        <dd className="font-normal text-[#242D1B]">{branch.address}</dd>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:gap-3">
                        <dt className="min-w-[100px] font-medium text-[#171E10]">Horario:</dt>
                        <dd className="font-normal text-[#242D1B]">{branch.schedule}</dd>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:gap-3">
                        <dt className="min-w-[100px] font-medium text-[#171E10]">En tienda:</dt>
                        <dd className="font-normal text-[#242D1B]">{branch.specialties}</dd>
                      </div>
                    </dl>

                    {/* Botones regulados por Ley de Fitts (min-h-52px) alineados siempre en horizontal (2 columnas iguales) */}
                    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <a
                        href={branch.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[52px] w-full items-center justify-center gap-1.5 rounded-full bg-[#3D4C26] px-4 py-3 text-[14px] font-medium whitespace-nowrap text-white shadow-sm transition-colors hover:bg-[#222B16] 2xl:text-[15px]"
                      >
                        <span>Abrir ruta en Google Maps</span>
                        <span aria-hidden="true">↗</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => onSelectBranchForPhoto(branch.id)}
                        className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border-2 border-[#3D4C26] bg-white px-4 py-3 text-[14px] font-medium whitespace-nowrap text-[#222B16] transition-colors hover:bg-[#3D4C26]/10 2xl:text-[15px]"
                      >
                        <span>Consultar a {branch.name}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECCIÓN 06: COMUNIDAD Y REDES SOCIALES — ALTO CONTRASTE SOBRE BOSQUE PROFUNDO */}
      <section
        id="comunidad"
        aria-labelledby="comunidad-heading"
        className="scroll-mt-20 bg-[#222B16] py-20 text-white sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div data-reveal className="scroll-reveal-glide-left lg:col-span-5">
              <div className="inline-flex items-center gap-2.5">
                <span className="font-numeric rounded-full bg-white px-3 py-0.5 text-xs font-semibold text-[#171E10]">
                  06
                </span>
                <span className="font-acumin text-xs font-medium tracking-[0.18em] uppercase text-[#DCE2CC]">
                  Comunidad en tiempo real
                </span>
              </div>
              <h2
                id="comunidad-heading"
                className="font-acumin mt-2.5 text-3xl font-normal text-white sm:text-5xl"
              >
                Redes Sociales y Contacto Directo
              </h2>
              <p className="font-acumin mt-4 text-[17px] font-light leading-relaxed text-white/90">
                Síguenos para enterarte cada vez que renovamos los percheros Todo a $1.000 y las promociones de 3 prendas por $10.000 en Lenca y Puerto Montt.
              </p>
            </div>

            {/* Filas interactivas amplias (Ley de Fitts: toda la fila de 76px+ es área clicable) */}
            <div
              data-reveal
              className="scroll-reveal-rise space-y-3 lg:col-span-7"
            >
              {SOCIAL_CHANNELS.map((ch) => (
                <a
                  key={ch.platform}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[78px] flex-col justify-between gap-2 rounded-2xl border border-white/15 bg-[#1A2211]/80 px-6 py-4 transition-all hover:border-[#DCE2CC]/60 hover:bg-[#1A2211] sm:flex-row sm:items-center"
                >
                  <div>
                    <span className="font-acumin text-xs font-medium tracking-[0.16em] uppercase text-[#DCE2CC]">
                      {ch.platform}
                    </span>
                    <p className="font-numeric mt-0.5 text-xl font-medium text-white">
                      {ch.handle}
                    </p>
                    <p className="font-acumin text-sm font-light text-white/85">{ch.detail}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center self-start rounded-full border border-white/25 text-base text-white transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-white group-hover:text-[#171E10] sm:self-center"
                  >
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER CLARAMENTE DELIMITADO */}
      <footer className="border-t border-white/15 bg-[#141A0D] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-8 border-b border-white/15 pb-10 md:flex-row md:items-center">
            <div className="max-w-sm">
              <ModaAustralLogo className="h-14 w-auto text-white" />
              <p className="font-acumin mt-3 text-[15px] font-light text-white/85">
                Moda circular y reutilización textil en Carretera Austral Km 32 (Lenca) y Torre Campanario Of. 306 (Puerto Montt).
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="font-acumin text-xs font-medium tracking-[0.16em] uppercase text-[#DCE2CC]">
                Acceso Directo a Perfiles
              </span>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => onQuickRoleLogin('admin@modaaustral.cl')}
                  className="min-h-[44px] cursor-pointer rounded-full border border-white/40 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white hover:bg-[#3D4C26]"
                >
                  Dueña · Adriana
                </button>
                <button
                  type="button"
                  onClick={() => onQuickRoleLogin('vendedora@modaaustral.cl')}
                  className="min-h-[44px] cursor-pointer rounded-full border border-white/40 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white hover:bg-[#3D4C26]"
                >
                  Caja Sede Lenca
                </button>
                <button
                  type="button"
                  onClick={() => onQuickRoleLogin('puertomontt@modaaustral.cl')}
                  className="min-h-[44px] cursor-pointer rounded-full border border-white/40 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white hover:bg-[#3D4C26]"
                >
                  Caja Sede Puerto Montt
                </button>
                <button
                  type="button"
                  onClick={() => onQuickRoleLogin('cliente1@gmail.com')}
                  className="min-h-[44px] cursor-pointer rounded-full border border-white/40 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white hover:bg-[#3D4C26]"
                >
                  Perfil Cliente
                </button>
              </div>
            </div>
          </div>

          <div className="font-numeric mt-7 flex flex-col justify-between gap-2 text-xs font-normal text-white/75 sm:flex-row">
            <span>© {new Date().getFullYear()} Moda Austral · Lenca y Puerto Montt, Chile.</span>
            <span>WhatsApp: {STORE_SOCIALS.whatsappDisplay} · Instagram: {STORE_SOCIALS.instagramHandle}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
