import { useEffect, useState } from 'react';
import type { UserAccount } from '@/types/platform';
import { STORE_SOCIALS } from '@/data/platformStore';
import { ModaAustralLogo } from '@/components/ui/ModaAustralLogo';

interface BotanicalHeaderProps {
  isScrolled: boolean;
  docProgress: number;
  topAnnouncement: string;
  activeUser: UserAccount | null;
  activeView: 'public' | 'portal';
  onSwitchView: (view: 'public' | 'portal') => void;
  onOpenAuthModal: () => void;
  onLogout: () => void;
}

const NAV_LINKS = [
  { label: 'Ofertas', href: '#ofertas' },
  { label: 'Espacios', href: '#espacios' },
  { label: 'Historia', href: '#historia' },
  { label: 'Consulta con Foto', href: '#consulta-foto' },
  { label: 'Sucursales', href: '#sucursales' },
  { label: 'Redes', href: '#comunidad' },
] as const;

export function BotanicalHeader({
  isScrolled,
  docProgress,
  topAnnouncement,
  activeUser,
  activeView,
  onSwitchView,
  onOpenAuthModal,
  onLogout,
}: BotanicalHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const solidBar = isScrolled || activeView === 'portal' || mobileOpen;

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleAnchorClick = (href: string) => {
    setMobileOpen(false);
    if (activeView !== 'public') {
      onSwitchView('public');
      setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Cinta superior de alto contraste */}
      {!solidBar && (
        <div className="border-b border-white/15 bg-[#171E10] text-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs sm:px-8 sm:text-[13px]">
            <p className="truncate font-normal text-white">{topAnnouncement}</p>
            <a
              href={`https://wa.me/${STORE_SOCIALS.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-numeric ml-4 hidden shrink-0 items-center gap-1.5 font-medium text-[#D8DEC7] transition-colors hover:text-white sm:inline-flex"
            >
              <span>WhatsApp {STORE_SOCIALS.whatsappDisplay}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      )}

      {/* Barra principal con gradiente calibrado sobre imagen HD y áreas táctiles reguladas (Ley de Fitts) */}
      <div
        className={`relative z-20 transition-all duration-300 ${
          mobileOpen
            ? 'border-b border-[#979E7E] bg-[#FAFAF7] py-2.5 text-[#171E10]'
            : solidBar
              ? 'border-b border-[#B6BDA2] bg-[#FAFAF7]/97 py-2.5 text-[#171E10] shadow-[0_6px_24px_rgba(20,26,13,0.08)] backdrop-blur-md'
              : 'bg-gradient-to-b from-[#11170B]/92 via-[#11170B]/62 to-transparent py-3.5 text-white sm:py-4'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-8">
          {/* Logo Oficial Intacto: Hoja arriba + Moda Austral abajo */}
          <a
            href="#inicio"
            onClick={(e) => {
              setMobileOpen(false);
              if (activeView !== 'public') {
                e.preventDefault();
                onSwitchView('public');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            aria-label="Ir al inicio de Moda Austral"
            className={`inline-flex min-h-[44px] shrink-0 items-center transition-colors duration-300 ${
              solidBar ? 'text-[#3D4C26]' : 'text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]'
            }`}
          >
            <ModaAustralLogo
              className={`w-auto transition-all duration-300 ${
                solidBar ? 'h-10 sm:h-11' : 'h-11 sm:h-13'
              }`}
            />
          </a>

          {/* Navegación Desktop con áreas de clic amplias (Ley de Fitts: min-h-44px + padding horizontal) */}
          <nav aria-label="Navegación principal" className="hidden items-center gap-1.5 lg:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleAnchorClick(item.href)}
                className={`inline-flex min-h-[44px] items-center rounded-full px-4 text-[15px] font-normal transition-colors ${
                  solidBar
                    ? 'text-[#171E10] hover:bg-[#3D4C26]/10 hover:text-[#222B16]'
                    : 'text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)] hover:bg-white/15'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Controles de Perfil + Menú Hamburguesa (Tamaños regulados >= 44px por Ley de Fitts) */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {activeUser ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onSwitchView(activeView === 'portal' ? 'public' : 'portal');
                  }}
                  className={`inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap shadow-sm transition-colors sm:px-5 sm:text-sm ${
                    activeView === 'portal'
                      ? 'bg-[#171E10] text-white hover:bg-[#3D4C26]'
                      : 'bg-[#3D4C26] text-white hover:bg-[#222B16]'
                  }`}
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#D8DEC7]" aria-hidden="true" />
                  <span>
                    {activeView === 'portal'
                      ? '← Ver Página'
                      : activeUser.role === 'owner'
                        ? 'Panel Adriana'
                        : activeUser.role === 'seller'
                          ? `Caja ${activeUser.branch}`
                          : 'Mi Cuenta'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onOpenAuthModal}
                  className={`hidden min-h-[46px] cursor-pointer items-center rounded-full border px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors md:inline-flex ${
                    solidBar
                      ? 'border-[#3D4C26] text-[#222B16] hover:bg-[#3D4C26]/10'
                      : 'border-white/75 bg-[#171E10]/55 text-white backdrop-blur-sm hover:bg-white/20'
                  }`}
                >
                  Cambiar rol
                </button>
                <button
                  type="button"
                  onClick={onLogout}
                  className={`hidden min-h-[44px] cursor-pointer items-center px-3 text-xs font-medium transition-opacity hover:opacity-75 lg:inline-flex ${
                    solidBar ? 'text-[#171E10]/80' : 'text-white'
                  }`}
                >
                  Salir
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenAuthModal}
                className={`inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap transition-all sm:px-5 sm:text-sm ${
                  solidBar
                    ? 'bg-[#3D4C26] text-white shadow-sm hover:bg-[#222B16]'
                    : 'border border-white/80 bg-[#171E10]/70 text-white shadow-md backdrop-blur-md hover:bg-white hover:text-[#171E10]'
                }`}
              >
                <svg
                  className="h-4 w-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M20 21a8 8 0 0 0-16 0" />
                  <circle cx="12" cy="8" r="4" />
                </svg>
                <span>Acceso Perfiles</span>
              </button>
            )}

            {/* Botón Hamburguesa Táctil 46x46px */}
            <button
              type="button"
              aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className={`inline-flex h-[46px] w-[46px] shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors lg:hidden ${
                solidBar
                  ? 'border-[#3D4C26]/45 bg-white text-[#171E10] hover:bg-[#E8E9E4]'
                  : 'border-white/75 bg-[#171E10]/70 text-white backdrop-blur-md hover:bg-white/20'
              }`}
            >
              {mobileOpen ? (
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 7h16M4 12h16M4 17h11" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Indicador de progreso de lectura */}
        {activeView === 'public' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] origin-left bg-[#3D4C26] transition-transform duration-150"
            style={{
              transform: `scaleX(${isScrolled ? docProgress : 0})`,
              opacity: isScrolled ? 0.95 : 0,
            }}
          />
        )}
      </div>

      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-10 bg-[#171E10]/55 backdrop-blur-[2px] lg:hidden"
        />
      )}

      {/* Cajón Móvil con objetivos táctiles amplios (min-h-50px por fila) */}
      <div
        className={`relative z-20 overflow-hidden border-b border-[#979E7E] bg-[#FAFAF7] text-[#171E10] transition-all duration-300 lg:hidden ${
          mobileOpen
            ? 'max-h-[580px] opacity-100 shadow-2xl'
            : 'pointer-events-none max-h-0 border-b-0 opacity-0'
        }`}
      >
        <nav aria-label="Menú móvil" className="mx-auto max-w-7xl px-5 py-6">
          <div className="divide-y divide-[#C8CEB8]">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleAnchorClick(item.href)}
                className="flex min-h-[50px] items-center justify-between py-3 text-[17px] font-normal text-[#171E10] transition-colors hover:text-[#3D4C26]"
              >
                <span>{item.label}</span>
                <span className="text-base text-[#3D4C26]" aria-hidden="true">→</span>
              </a>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAuthModal();
              }}
              className="min-h-[50px] cursor-pointer rounded-full bg-[#3D4C26] px-6 py-3 text-[15px] font-medium text-white"
            >
              {activeUser ? `Cambiar perfil (${activeUser.name})` : 'Ingresar a Perfiles Demo'}
            </button>

            {activeUser && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onLogout();
                }}
                className="min-h-[50px] cursor-pointer rounded-full border border-[#171E10]/35 px-6 py-3 text-[15px] font-medium text-[#171E10]"
              >
                Cerrar sesión
              </button>
            )}

            <a
              href={`https://wa.me/${STORE_SOCIALS.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-numeric inline-flex min-h-[50px] items-center justify-center rounded-full border-2 border-[#3D4C26] px-6 py-3 text-[15px] font-medium text-[#222B16]"
            >
              WhatsApp {STORE_SOCIALS.whatsappDisplay}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
