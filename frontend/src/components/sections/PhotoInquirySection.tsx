import { useEffect, useRef, useState } from 'react';
import type { BranchId, PhotoInquiry, UserAccount } from '@/types/platform';
import { compressUploadedImage, STORE_SOCIALS } from '@/data/platformStore';

interface PhotoInquirySectionProps {
  preferredBranch: BranchId;
  prefilledTopic: string;
  activeUser: UserAccount | null;
  onSubmitInquiry: (params: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    branch: BranchId;
    size: string;
    description: string;
    imageUrl: string;
  }) => PhotoInquiry;
  onOpenCustomerPortal: () => void;
}

const SAMPLE_DRIVE_REFERENCES = [
  { label: 'Ejemplo Vestuario', url: '/images/drive/consulta-vestuario-estacion.jpg' },
  { label: 'Ejemplo Calzado', url: '/images/drive/consulta-calzado-verano.jpg' },
  { label: 'Ejemplo Bolsos', url: '/images/drive/espacio-bolsos-mochilas.jpg' },
] as const;

export function PhotoInquirySection({
  preferredBranch,
  prefilledTopic,
  activeUser,
  onSubmitInquiry,
  onOpenCustomerPortal,
}: PhotoInquirySectionProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [branch, setBranch] = useState<BranchId>(preferredBranch);
  const [imageUrl, setImageUrl] = useState<string>('');
  const [isCompressing, setIsCompressing] = useState(false);
  const [size, setSize] = useState('');
  const [description, setDescription] = useState('');
  const [customerName, setCustomerName] = useState(activeUser?.name ?? '');
  const [customerEmail, setCustomerEmail] = useState(activeUser?.email ?? '');
  const [customerPhone, setCustomerPhone] = useState(activeUser?.phone ?? '');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedInquiry, setSubmittedInquiry] = useState<PhotoInquiry | null>(null);

  useEffect(() => {
    setBranch(preferredBranch);
  }, [preferredBranch]);

  useEffect(() => {
    if (prefilledTopic) {
      setDescription(`Hola, consulto disponibilidad por "${prefilledTopic}". `);
    }
  }, [prefilledTopic]);

  useEffect(() => {
    if (activeUser) {
      setCustomerName(activeUser.name);
      setCustomerEmail(activeUser.email);
      if (activeUser.phone) setCustomerPhone(activeUser.phone);
    }
  }, [activeUser]);

  const handleFilePick = async (file?: File | null) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Selecciona una imagen en formato JPG, PNG o WebP.');
      return;
    }
    setErrorMsg('');
    setIsCompressing(true);
    try {
      const compressed = await compressUploadedImage(file);
      setImageUrl(compressed);
    } catch {
      setErrorMsg('No pudimos procesar la fotografía. Intenta con otra imagen.');
    } finally {
      setIsCompressing(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!imageUrl) {
      setErrorMsg('Sube una fotografía de la prenda que buscas (o toca un ejemplo rápido).');
      return;
    }
    if (!description.trim()) {
      setErrorMsg('Escribe brevemente qué prenda, color o talla necesitas.');
      return;
    }
    if (!customerName.trim() || !customerEmail.trim()) {
      setErrorMsg('Ingresa tu nombre y correo para recibir nuestra respuesta.');
      return;
    }

    const created = onSubmitInquiry({
      customerName,
      customerEmail,
      customerPhone: customerPhone || 'Sin teléfono indicado',
      branch,
      size,
      description,
      imageUrl,
    });

    setSubmittedInquiry(created);
  };

  const whatsappText = encodeURIComponent(
    `Hola Moda Austral, quiero consultar en Sede ${branch} si tienen alguna prenda similar a mi referencia.\n` +
      `• Talla aproximada: ${size || 'Por confirmar'}\n` +
      `• Detalle: ${description || 'Busco prenda de temporada'}\n` +
      `• Nombre: ${customerName || 'Visitante web'}`
  );

  return (
    <section
      id="consulta-foto"
      aria-labelledby="consulta-foto-heading"
      className="relative scroll-mt-20 border-b border-[#BFC5B0] bg-[#E5E8DF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Columna Izquierda: Pasos grandes agrupados por Ley de Proximidad */}
          <div data-reveal className="scroll-reveal-glide-left lg:col-span-5">
            <div className="inline-flex items-center gap-2.5">
              <span className="font-numeric rounded-full bg-[#3D4C26] px-3 py-0.5 text-xs font-semibold text-white">
                04
              </span>
              <span className="font-acumin text-xs font-medium tracking-[0.18em] uppercase text-[#2F3B1D]">
                ¿Buscas una prenda parecida?
              </span>
            </div>

            <h2
              id="consulta-foto-heading"
              className="font-acumin mt-2.5 text-3xl font-normal text-[#171E10] sm:text-4xl"
            >
              Consulta Disponibilidad con Foto
            </h2>

            <p className="font-acumin mt-3 text-[15px] font-normal leading-relaxed text-[#2A3320]">
              Envíanos una imagen de referencia y revisamos nuestros percheros en Lenca o Puerto Montt por ti.
            </p>

            {/* Pasos con títulos grandes (26px) y agrupación interna clara */}
            <ol className="mt-8 space-y-4">
              <li className="rounded-2xl border border-[#C3C9B4] bg-[#FAFAF7] p-5">
                <span className="font-numeric inline-block rounded-full bg-[#3D4C26]/12 px-3 py-0.5 text-xs font-semibold tracking-wider uppercase text-[#2F3B1D]">
                  Paso 1
                </span>
                <h3 className="font-acumin mt-2 text-2xl font-normal leading-snug text-[#171E10] sm:text-[26px]">
                  Sube una foto de la prenda
                </h3>
                <p className="font-acumin mt-1 text-[15px] font-light text-[#2A3320]">
                  Desde la galería de tu teléfono o computador.
                </p>
              </li>

              <li className="rounded-2xl border border-[#C3C9B4] bg-[#FAFAF7] p-5">
                <span className="font-numeric inline-block rounded-full bg-[#3D4C26]/12 px-3 py-0.5 text-xs font-semibold tracking-wider uppercase text-[#2F3B1D]">
                  Paso 2
                </span>
                <h3 className="font-acumin mt-2 text-2xl font-normal leading-snug text-[#171E10] sm:text-[26px]">
                  Elige Lenca o Puerto Montt
                </h3>
                <p className="font-acumin mt-1 text-[15px] font-light text-[#2A3320]">
                  Selecciona la sucursal e indica tu talla aproximada.
                </p>
              </li>

              <li className="rounded-2xl border border-[#C3C9B4] bg-[#FAFAF7] p-5">
                <span className="font-numeric inline-block rounded-full bg-[#3D4C26]/12 px-3 py-0.5 text-xs font-semibold tracking-wider uppercase text-[#2F3B1D]">
                  Paso 3
                </span>
                <h3 className="font-acumin mt-2 text-2xl font-normal leading-snug text-[#171E10] sm:text-[26px]">
                  Recibe nuestra respuesta
                </h3>
                <p className="font-acumin mt-1 text-[15px] font-light text-[#2A3320]">
                  Te confirmamos disponibilidad en tu cuenta o por WhatsApp.
                </p>
              </li>
            </ol>
          </div>

          {/* Columna Derecha: Región Común blanca de alto contraste con controles regulados por Ley de Fitts */}
          <div
            data-reveal
            className="scroll-reveal-rise rounded-[24px] border border-[#BFC5B0] bg-white p-6 shadow-[0_14px_36px_-14px_rgba(23,30,16,0.12)] sm:p-10 lg:col-span-7"
          >
            {submittedInquiry ? (
              <div className="py-2">
                <span className="font-acumin inline-block rounded-full bg-[#3D4C26]/15 px-4 py-1 text-xs font-semibold tracking-[0.14em] uppercase text-[#2F3B1D]">
                  ✓ Consulta enviada a Sede {submittedInquiry.branch}
                </span>

                <h3 className="font-acumin mt-3 text-3xl font-normal text-[#171E10]">
                  Recibimos tu solicitud correctamente
                </h3>

                <div className="mt-6 flex flex-col gap-5 border-y border-[#CFD4C3] py-6 sm:flex-row sm:items-center">
                  <div className="hd-media-frame h-28 w-28 shrink-0">
                    <img
                      src={submittedInquiry.imageUrl}
                      alt="Referencia enviada"
                      className="hd-photo"
                    />
                  </div>
                  <div className="space-y-1 text-[17px]">
                    <p className="font-medium text-[#171E10]">
                      Sede {submittedInquiry.branch} · Talla: {submittedInquiry.size}
                    </p>
                    <p className="font-light text-[#242D1B]">
                      “{submittedInquiry.description}”
                    </p>
                    <p className="font-numeric text-sm font-normal text-[#4A5778]">
                      Contacto: {submittedInquiry.customerEmail}
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href={`https://wa.me/${STORE_SOCIALS.whatsappNumber}?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[54px] items-center gap-2 rounded-full bg-[#3D4C26] px-7 py-3 text-[16px] font-medium text-white transition-colors hover:bg-[#222B16]"
                  >
                    <span>Consultar también por WhatsApp</span>
                    <span aria-hidden="true">↗</span>
                  </a>

                  {activeUser?.role === 'customer' && (
                    <button
                      type="button"
                      onClick={onOpenCustomerPortal}
                      className="min-h-[54px] cursor-pointer rounded-full border-2 border-[#3D4C26] px-6 py-3 text-[16px] font-medium text-[#222B16] hover:bg-[#3D4C26]/10"
                    >
                      Ver en Mi Cuenta
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedInquiry(null);
                      setDescription('');
                      setSize('');
                      setImageUrl('');
                    }}
                    className="min-h-[48px] cursor-pointer px-4 py-2 text-[16px] font-medium text-[#222B16] underline underline-offset-4 hover:text-[#3D4C26]"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-7" noValidate>
                {/* Grupo 1: Carga Fotográfica */}
                <div>
                  <label className="font-acumin block text-xl font-medium text-[#171E10] sm:text-[21px]">
                    1. Fotografía de la prenda
                  </label>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFilePick(e.target.files?.[0])}
                    className="sr-only"
                    id="photo-upload-input"
                  />

                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      handleFilePick(e.dataTransfer.files?.[0]);
                    }}
                    className="mt-2.5"
                  >
                    {imageUrl ? (
                      <div className="flex flex-col items-start gap-5 rounded-2xl border border-[#979E7E] bg-[#F5F6F2] p-4 sm:flex-row sm:items-center">
                        <div className="hd-media-frame h-28 w-28 shrink-0">
                          <img
                            src={imageUrl}
                            alt="Vista previa de prenda consultada"
                            className="hd-photo"
                          />
                        </div>
                        <div>
                          <p className="text-[17px] font-medium text-[#171E10]">
                            Fotografía lista para enviar
                          </p>
                          <div className="mt-3 flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              onClick={() => fileInputRef.current?.click()}
                              className="min-h-[44px] cursor-pointer rounded-full border border-[#3D4C26] bg-white px-4 py-2 text-sm font-medium text-[#222B16] hover:bg-[#E8E9E4]"
                            >
                              Cambiar foto
                            </button>
                            <button
                              type="button"
                              onClick={() => setImageUrl('')}
                              className="min-h-[44px] cursor-pointer px-3 py-2 text-sm font-normal text-[#2A3320] underline"
                            >
                              Quitar
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="flex min-h-[168px] w-full cursor-pointer flex-col items-center justify-center rounded-[18px] border-2 border-dashed border-[#6D7759] bg-[#F5F6F2] px-6 py-8 text-center transition-colors hover:border-[#3D4C26] hover:bg-[#ECEEE7]"
                      >
                        <svg
                          className="h-10 w-10 text-[#3D4C26]"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          aria-hidden="true"
                        >
                          <path d="M4 16l4.5-4.5a2 2 0 0 1 2.8 0L16 16m-2-2l1.5-1.5a2 2 0 0 1 2.8 0L20 14" />
                          <rect x="3" y="4" width="18" height="16" rx="3" />
                          <circle cx="8.5" cy="9" r="1.5" />
                        </svg>
                        <span className="mt-3 text-[18px] font-medium text-[#171E10]">
                          {isCompressing
                            ? 'Optimizando imagen...'
                            : 'Toca aquí para seleccionar o tomar una foto'}
                        </span>
                        <span className="mt-1 text-[15px] font-normal text-[#2A3320]">
                          Formatos JPG, PNG o foto desde celular
                        </span>
                      </button>
                    )}
                  </div>

                  {/* Botones de ejemplo táctiles (Ley de Fitts: min-h-44px + área clara) */}
                  <div className="mt-3 flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-medium text-[#2A3320]">
                      Probar con referencia real:
                    </span>
                    {SAMPLE_DRIVE_REFERENCES.map((sample) => (
                      <button
                        key={sample.url}
                        type="button"
                        onClick={() => {
                          setImageUrl(sample.url);
                          setErrorMsg('');
                        }}
                        className="min-h-[44px] cursor-pointer rounded-full border border-[#979E7E] bg-[#F5F6F2] px-4 py-2 text-xs font-medium text-[#222B16] transition-colors hover:border-[#3D4C26] hover:bg-[#3D4C26] hover:text-white"
                      >
                        {sample.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Grupo 2: Sucursal (Objetivos grandes min-h-56px por Ley de Fitts) */}
                <div>
                  <span className="font-acumin block text-xl font-medium text-[#171E10] sm:text-[21px]">
                    2. Elige la sucursal
                  </span>
                  <div className="mt-2.5 grid grid-cols-2 gap-3.5">
                    {(['Lenca', 'Puerto Montt'] as BranchId[]).map((b) => {
                      const selected = branch === b;
                      return (
                        <button
                          key={b}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setBranch(b)}
                          className={`min-h-[56px] cursor-pointer rounded-xl border-2 px-4 py-3 text-[17px] font-medium whitespace-nowrap transition-all ${
                            selected
                              ? 'border-[#3D4C26] bg-[#3D4C26] text-white shadow-sm'
                              : 'border-[#979E7E] bg-[#FAFAF7] text-[#171E10] hover:border-[#3D4C26]'
                          }`}
                        >
                          Sede {b}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Grupo 3: Talla y Detalles (Proximidad label -> input con mt-1.5) */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="inquiry-size"
                      className="block text-[16px] font-medium text-[#171E10]"
                    >
                      Talla aproximada
                    </label>
                    <input
                      id="inquiry-size"
                      type="text"
                      value={size}
                      onChange={(e) => setSize(e.target.value)}
                      placeholder="Ej: M, L, 38"
                      className="mt-1.5 min-h-[52px] w-full rounded-xl border border-[#838B6E] bg-[#FAFAF7] px-4 py-2.5 text-[17px] font-normal text-[#171E10] placeholder:text-[#555E49]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="inquiry-desc"
                      className="block text-[16px] font-medium text-[#171E10]"
                    >
                      ¿Qué prenda buscas? *
                    </label>
                    <input
                      id="inquiry-desc"
                      type="text"
                      required
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Ej: Jeans azul clásico o chaleco liviano"
                      className="mt-1.5 min-h-[52px] w-full rounded-xl border border-[#838B6E] bg-[#FAFAF7] px-4 py-2.5 text-[17px] font-normal text-[#171E10] placeholder:text-[#555E49]"
                    />
                  </div>
                </div>

                {/* Grupo 4: Contacto (objetivos uniformes min-h-52px por Ley de Fitts) */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-[15px] font-medium text-[#171E10]"
                    >
                      Tu nombre *
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Nombre"
                      className="mt-1.5 min-h-[52px] w-full rounded-xl border border-[#838B6E] bg-[#FAFAF7] px-3.5 py-2.5 text-[16px] font-normal text-[#171E10] placeholder:text-[#555E49]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-[15px] font-medium text-[#171E10]"
                    >
                      Correo *
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="cliente1@gmail.com"
                      className="mt-1.5 min-h-[52px] w-full rounded-xl border border-[#838B6E] bg-[#FAFAF7] px-3.5 py-2.5 text-[16px] font-normal text-[#171E10] placeholder:text-[#555E49]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inquiry-phone"
                      className="block text-[15px] font-medium text-[#171E10]"
                    >
                      Teléfono (opcional)
                    </label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+56 9 ..."
                      className="font-numeric mt-1.5 min-h-[52px] w-full rounded-xl border border-[#838B6E] bg-[#FAFAF7] px-3.5 py-2.5 text-[16px] font-normal text-[#171E10] placeholder:text-[#555E49]"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="rounded-xl border border-[#7B2D20]/40 bg-[#7B2D20]/10 px-4 py-3 text-[15px] font-medium text-[#6B2014]"
                  >
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-col gap-3.5 pt-2 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    className="inline-flex min-h-[56px] flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#3D4C26] px-8 py-3.5 text-[17px] font-medium text-white shadow-sm transition-colors hover:bg-[#222B16]"
                  >
                    <span>Enviar Consulta a Sede {branch}</span>
                    <span aria-hidden="true">→</span>
                  </button>

                  <a
                    href={`https://wa.me/${STORE_SOCIALS.whatsappNumber}?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-full border-2 border-[#3D4C26] bg-white px-7 py-3.5 text-[16px] font-medium text-[#222B16] transition-colors hover:bg-[#3D4C26]/10"
                  >
                    <span>WhatsApp Directo</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
