import { useEffect, useState } from 'react';
import type { UserAccount } from '@/types/platform';
import { DEMO_ACCOUNTS, findAccountByEmail } from '@/data/platformStore';
import { ModaAustralLogo } from '@/components/ui/ModaAustralLogo';

interface AuthRoleModalProps {
  isOpen: boolean;
  activeUser: UserAccount | null;
  onClose: () => void;
  onSelectUser: (user: UserAccount) => void;
}

export function AuthRoleModal({
  isOpen,
  activeUser,
  onClose,
  onSelectUser,
}: AuthRoleModalProps) {
  const [emailInput, setEmailInput] = useState('admin@modaaustral.cl');
  const [passwordInput, setPasswordInput] = useState('austral2026');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const matched = findAccountByEmail(emailInput);
    if (!matched) {
      setError(
        'Usa admin@modaaustral.cl, vendedora@modaaustral.cl, puertomontt@modaaustral.cl o cliente1@gmail.com.'
      );
      return;
    }
    setError('');
    onSelectUser(matched);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1E2616]/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-[#F4F5F1] p-6 text-[#1E2616] shadow-2xl sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#ADB293]/60 pb-5">
          <div>
            <ModaAustralLogo className="h-12 w-auto text-[#46562D]" />
            <h2 id="auth-modal-title" className="font-acumin mt-3 text-2xl font-normal text-[#1E2616] sm:text-3xl">
              Seleccionar Perfil
            </h2>
            <p className="mt-1 text-[15px] font-light text-[#1E2616]/75">
              Elige una cuenta para entrar directamente o ingresa con correo.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana de acceso"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#ADB293] text-[#1E2616] hover:bg-[#E8E9E4]"
          >
            ✕
          </button>
        </div>

        {/* Lista limpia dividida por líneas — cero tarjetas dentro del modal */}
        <div className="divide-y divide-[#ADB293]/55 border-b border-[#ADB293]/60">
          {DEMO_ACCOUNTS.map((acc) => {
            const isCurrent = activeUser?.id === acc.id;
            return (
              <button
                key={acc.id}
                type="button"
                onClick={() => onSelectUser(acc)}
                className="group flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors hover:bg-[#E8E9E4]/60 px-2"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[16px] font-normal text-[#1E2616] group-hover:text-[#46562D]">
                      {acc.name}
                    </span>
                    <span className="text-xs font-normal whitespace-nowrap text-[#46562D]">
                      · {acc.roleLabel}
                    </span>
                    {isCurrent && (
                      <span className="text-xs font-medium text-[#556386]">(Activa)</span>
                    )}
                  </div>
                  <p className="font-numeric truncate text-xs font-light text-[#1E2616]/65">
                    {acc.email}
                  </p>
                </div>
                <span className="shrink-0 text-sm text-[#46562D] transition-transform group-hover:translate-x-1">
                  Entrar →
                </span>
              </button>
            );
          })}
        </div>

        {/* Ingreso Manual */}
        <form onSubmit={handleManualSubmit} className="mt-6">
          <span className="text-xs font-normal tracking-wider uppercase text-[#1E2616]/65">
            Ingreso con correo electrónico
          </span>

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-5">
            <div className="sm:col-span-3">
              <label htmlFor="login-email" className="sr-only">
                Correo electrónico
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="admin@modaaustral.cl"
                className="font-numeric min-h-[46px] w-full rounded-xl border border-[#ADB293] bg-white px-3.5 py-2 text-sm text-[#1E2616]"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="login-password" className="sr-only">
                Contraseña
              </label>
              <input
                id="login-password"
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Contraseña"
                className="min-h-[46px] w-full rounded-xl border border-[#ADB293] bg-white px-3.5 py-2 text-sm text-[#1E2616]"
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="mt-2.5 text-sm font-normal text-[#7B2D20]">
              {error}
            </p>
          )}

          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              className="min-h-[46px] cursor-pointer rounded-full bg-[#46562D] px-7 py-2.5 text-sm font-normal text-[#E8E9E4] hover:bg-[#2B361B]"
            >
              Iniciar Sesión
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
