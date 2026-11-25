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
  { label: 'Historia', href: '#historia' },
  { label: 'Ofertas', href: '#ofertas' },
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
      {/* Cinta superior informativa */}
      {!solidBar && (
        <div className="bg-[#2B361B] text-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs sm:px-8 sm:text-[13px]">
            <p className="truncate font-light text-white/95">{topAnnouncement}</p>
            <a
              href={`https://wa.me/${STORE_SOCIALS.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-numeric ml-4 hidden shrink-0 items-center gap-1.5 text-[#ADB293] transition-colors hover:text-white sm:inline-flex"
            >
              <span>WhatsApp {STORE_SOCIALS.whatsappDisplay}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      )}

      {/* Barra principal persistente con el Logo Oficial Apilado (Hoja arriba + Moda Austral abajo) */}
      <div
        className={`relative z-20 transition-all duration-300 ${
          mobileOpen
            ? 'border-b border-[#ADB293]/70 bg-[#F4F5F1] py-2.5 text-[#1E2616]'
            : solidBar
              ? 'border-b border-[#ADB293]/55 bg-[#E8E9E4]/96 py-2.5 text-[#1E2616] backdrop-blur-md'
              : 'bg-gradient-to-b from-[#1E2616]/65 via-[#1E2616]/25 to-transparent py-3.5 text-white sm:py-4'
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
            className={`inline-flex shrink-0 items-center transition-colors duration-300 ${
              solidBar ? 'text-[#46562D]' : 'text-white'
            }`}
          >
            <ModaAustralLogo
              className={`w-auto transition-all duration-300 ${
                solidBar ? 'h-10 sm:h-11' : 'h-11 sm:h-13'
              }`}
            />
          </a>

          {/* Navegación Desktop */}
          <nav aria-label="Navegación principal" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleAnchorClick(item.href)}
                className={`relative py-1 text-[15px] font-light transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                  solidBar
                    ? 'text-[#1E2616] hover:text-[#46562D] after:bg-[#46562D]'
                    : 'text-white hover:text-white after:bg-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Controles de Perfil + Botón Hamburguesa Móvil */}
          <div className="flex items-center gap-2 sm:gap-3">
            {activeUser ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onSwitchView(activeView === 'portal' ? 'public' : 'portal');
                  }}
                  className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 text-xs font-normal whitespace-nowrap transition-colors sm:px-4 sm:text-sm ${
                    activeView === 'portal'
                      ? 'bg-[#1E2616] text-white hover:bg-[#46562D]'
                      : 'bg-[#46562D] text-white hover:bg-[#2B361B]'
                  }`}
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#ADB293]" aria-hidden="true" />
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
                  className={`hidden min-h-[40px] cursor-pointer items-center rounded-full border px-3.5 py-2 text-xs font-normal whitespace-nowrap transition-colors md:inline-flex ${
                    solidBar
                      ? 'border-[#46562D]/35 text-[#46562D] hover:bg-[#46562D]/10'
                      : 'border-white/50 text-white hover:bg-white/15'
                  }`}
                >
                  Cambiar rol
                </button>
                <button
                  type="button"
                  onClick={onLogout}
                  className={`hidden cursor-pointer px-2 py-2 text-xs transition-opacity hover:opacity-75 lg:inline-flex ${
                    solidBar ? 'text-[#1E2616]/70' : 'text-white/85'
                  }`}
                >
                  Salir
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenAuthModal}
                className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 text-xs font-normal whitespace-nowrap transition-all sm:px-4 sm:py-2.5 sm:text-sm ${
                  solidBar
                    ? 'bg-[#46562D] text-white hover:bg-[#2B361B]'
                    : 'border border-white/55 bg-[#1E2616]/40 text-white backdrop-blur-sm hover:bg-white hover:text-[#1E2616]'
                }`}
              >
                <svg
                  className="h-4 w-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M20 21a8 8 0 0 0-16 0" />
                  <circle cx="12" cy="8" r="4" />
                </svg>
                <span>Perfiles</span>
              </button>
            )}

            {/* Menú Hamburguesa Responsivo (< lg) */}
            <button
              type="button"
              aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className={`inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors lg:hidden ${
                solidBar
                  ? 'border-[#46562D]/30 text-[#1E2616] hover:bg-[#46562D]/10'
                  : 'border-white/45 bg-[#1E2616]/35 text-white hover:bg-white/15'
              }`}
            >
              {mobileOpen ? (
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M4 7h16M4 12h16M4 17h11" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Línea de progreso de lectura */}
        {activeView === 'public' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#46562D] transition-transform duration-150"
            style={{
              transform: `scaleX(${isScrolled ? docProgress : 0})`,
              opacity: isScrolled ? 0.85 : 0,
            }}
          />
        )}
      </div>

      {/* Velo oscuro al abrir menú móvil */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-10 bg-[#1E2616]/50 backdrop-blur-[2px] lg:hidden"
        />
      )}

      {/* Menú Desplegable Móvil 100% opaco */}
      <div
        className={`relative z-20 overflow-hidden border-b border-[#ADB293]/75 bg-[#F4F5F1] text-[#1E2616] transition-all duration-300 lg:hidden ${
          mobileOpen
            ? 'max-h-[540px] opacity-100 shadow-2xl'
            : 'pointer-events-none max-h-0 border-b-0 opacity-0'
        }`}
      >
        <nav aria-label="Menú móvil" className="mx-auto max-w-7xl px-5 py-6">
          <div className="divide-y divide-[#ADB293]/45">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleAnchorClick(item.href)}
                className="flex items-center justify-between py-3.5 text-[17px] font-normal text-[#1E2616] transition-colors hover:text-[#46562D]"
              >
                <span>{item.label}</span>
                <span className="text-sm text-[#46562D]" aria-hidden="true">→</span>
              </a>
            ))}
          </div>

          <div className="mt-5 flex flex-col gap-2.5 pt-2 sm:flex-row">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAuthModal();
              }}
              className="min-h-[46px] cursor-pointer rounded-full bg-[#46562D] px-5 py-2.5 text-sm font-normal text-white"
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
                className="min-h-[46px] cursor-pointer rounded-full border border-[#1E2616]/30 px-5 py-2.5 text-sm font-normal text-[#1E2616]"
              >
                Cerrar sesión
              </button>
            )}

            <a
              href={`https://wa.me/${STORE_SOCIALS.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-numeric inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#46562D] px-5 py-2.5 text-sm font-normal text-[#46562D]"
            >
              WhatsApp {STORE_SOCIALS.whatsappDisplay}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
