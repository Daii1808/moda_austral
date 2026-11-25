import { useEffect, useRef, useState } from 'react';
import type { BranchId, PhotoInquiry, UserAccount } from '@/types/platform';
import { compressUploadedImage, STORE_SOCIALS } from '@/data/platformStore';
import { GrayImagePlaceholder } from '@/components/ui/GrayImagePlaceholder';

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
  const [useDemoGrayBox, setUseDemoGrayBox] = useState(false);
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
      setUseDemoGrayBox(false);
    } catch {
      setErrorMsg('No pudimos procesar la fotografía. Intenta con otra imagen.');
    } finally {
      setIsCompressing(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!imageUrl && !useDemoGrayBox) {
      setErrorMsg('Sube una fotografía de la prenda que buscas antes de enviar.');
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
      className="relative scroll-mt-20 bg-[#F4F5F1] py-20 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Columna Izquierda: Pasos grandes y clarísimos pensados también para adultos mayores */}
          <div data-reveal className="scroll-reveal-glide-left lg:col-span-5">
            <span className="font-acumin block text-xs font-normal tracking-[0.18em] uppercase text-[#46562D]">
              ¿Buscas una prenda parecida?
            </span>
            <h2
              id="consulta-foto-heading"
              className="font-acumin mt-2 text-3xl font-normal text-[#1E2616] sm:text-4xl"
            >
              Consulta Disponibilidad con Foto
            </h2>

            {/* Texto informativo breve y contenido para que los pasos sean lo que destaque */}
            <p className="font-acumin mt-3 text-[15px] font-light leading-relaxed text-[#1E2616]/75">
              Envíanos una foto de referencia y revisamos nuestros percheros en Lenca o Puerto Montt por ti.
            </p>

            {/* Títulos de pasos grandes y muy legibles */}
            <ol className="mt-8 divide-y divide-[#ADB293]/65 border-y border-[#ADB293]/65">
              <li className="py-6">
                <span className="font-numeric block text-sm font-semibold tracking-wider uppercase text-[#46562D]">
                  Paso 1
                </span>
                <h3 className="font-acumin mt-1 text-2xl font-normal leading-snug text-[#1E2616] sm:text-[26px]">
                  Sube una foto de la prenda
                </h3>
                <p className="font-acumin mt-1 text-[15px] font-light text-[#1E2616]/70">
                  Desde la galería de tu teléfono o computador.
                </p>
              </li>

              <li className="py-6">
                <span className="font-numeric block text-sm font-semibold tracking-wider uppercase text-[#46562D]">
                  Paso 2
                </span>
                <h3 className="font-acumin mt-1 text-2xl font-normal leading-snug text-[#1E2616] sm:text-[26px]">
                  Elige Lenca o Puerto Montt
                </h3>
                <p className="font-acumin mt-1 text-[15px] font-light text-[#1E2616]/70">
                  Selecciona la sucursal e indica tu talla aproximada.
                </p>
              </li>

              <li className="py-6">
                <span className="font-numeric block text-sm font-semibold tracking-wider uppercase text-[#46562D]">
                  Paso 3
                </span>
                <h3 className="font-acumin mt-1 text-2xl font-normal leading-snug text-[#1E2616] sm:text-[26px]">
                  Recibe nuestra respuesta
                </h3>
                <p className="font-acumin mt-1 text-[15px] font-light text-[#1E2616]/70">
                  Te confirmamos disponibilidad en tu cuenta o por WhatsApp.
                </p>
              </li>
            </ol>
          </div>

          {/* Columna Derecha: Formulario limpio y de tamaño accesible */}
          <div
            data-reveal
            className="scroll-reveal-rise lg:col-span-7 lg:border-l lg:border-[#ADB293]/55 lg:pl-12"
          >
            {submittedInquiry ? (
              <div className="py-4">
                <span className="font-acumin text-xs font-medium tracking-[0.16em] uppercase text-[#46562D]">
                  ✓ Consulta enviada a Sede {submittedInquiry.branch}
                </span>

                <h3 className="font-acumin mt-3 text-3xl font-normal text-[#1E2616]">
                  Recibimos tu solicitud correctamente
                </h3>

                <div className="mt-6 flex flex-col gap-5 border-y border-[#ADB293]/55 py-6 sm:flex-row sm:items-center">
                  {submittedInquiry.imageUrl ? (
                    <img
                      src={submittedInquiry.imageUrl}
                      alt="Referencia enviada"
                      className="h-28 w-28 shrink-0 rounded-xl object-cover"
                    />
                  ) : (
                    <div className="w-28 shrink-0 overflow-hidden rounded-xl">
                      <GrayImagePlaceholder
                        label="Sin foto"
                        aspectClassName="aspect-square"
                      />
                    </div>
                  )}
                  <div className="space-y-1 text-[17px]">
                    <p className="font-normal text-[#1E2616]">
                      Sede {submittedInquiry.branch} · Talla: {submittedInquiry.size}
                    </p>
                    <p className="font-light text-[#1E2616]/80">
                      “{submittedInquiry.description}”
                    </p>
                    <p className="font-numeric text-sm font-light text-[#556386]">
                      Contacto: {submittedInquiry.customerEmail}
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href={`https://wa.me/${STORE_SOCIALS.whatsappNumber}?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#46562D] px-7 py-3 text-[16px] font-normal text-white transition-colors hover:bg-[#2B361B]"
                  >
                    <span>Consultar también por WhatsApp</span>
                    <span aria-hidden="true">↗</span>
                  </a>

                  {activeUser?.role === 'customer' && (
                    <button
                      type="button"
                      onClick={onOpenCustomerPortal}
                      className="min-h-[52px] cursor-pointer rounded-full border border-[#46562D] px-6 py-3 text-[16px] font-normal text-[#46562D] hover:bg-[#46562D]/10"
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
                      setUseDemoGrayBox(false);
                    }}
                    className="cursor-pointer py-2 text-[16px] font-normal text-[#1E2616]/75 underline underline-offset-4 hover:text-[#1E2616]"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8" noValidate>
                {/* Paso 1 en Formulario */}
                <div>
                  <label className="font-acumin block text-xl font-normal text-[#1E2616] sm:text-[22px]">
                    1. Sube la foto de la prenda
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
                    className="mt-3"
                  >
                    {imageUrl || useDemoGrayBox ? (
                      <div className="flex flex-col items-start gap-5 border-y border-[#ADB293]/60 py-4 sm:flex-row sm:items-center">
                        {imageUrl ? (
                          <img
                            src={imageUrl}
                            alt="Vista previa de prenda consultada"
                            className="h-28 w-28 rounded-xl object-cover"
                          />
                        ) : (
                          <div className="w-28 shrink-0 overflow-hidden rounded-xl">
                            <GrayImagePlaceholder
                              label="Referencia"
                              aspectClassName="aspect-square"
                            />
                          </div>
                        )}
                        <div>
                          <p className="text-[17px] font-normal text-[#1E2616]">
                            {imageUrl
                              ? 'Fotografía cargada correctamente'
                              : 'Espacio de imagen de prueba seleccionado'}
                          </p>
                          <div className="mt-2.5 flex items-center gap-4">
                            <button
                              type="button"
                              onClick={() => fileInputRef.current?.click()}
                              className="cursor-pointer text-[15px] font-normal text-[#46562D] underline underline-offset-4"
                            >
                              Subir foto desde mi equipo
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setImageUrl('');
                                setUseDemoGrayBox(false);
                              }}
                              className="cursor-pointer text-[15px] font-light text-[#1E2616]/70 hover:text-[#1E2616]"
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
                        className="flex min-h-[164px] w-full cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-[#46562D]/60 bg-[#CECFD0]/65 px-6 py-8 text-center transition-colors hover:border-[#46562D] hover:bg-[#CECFD0]/90"
                      >
                        <svg
                          className="h-10 w-10 text-[#1E2616]/75"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          aria-hidden="true"
                        >
                          <path d="M4 16l4.5-4.5a2 2 0 0 1 2.8 0L16 16m-2-2l1.5-1.5a2 2 0 0 1 2.8 0L20 14" />
                          <rect x="3" y="4" width="18" height="16" rx="3" />
                          <circle cx="8.5" cy="9" r="1.5" />
                        </svg>
                        <span className="mt-3 text-[18px] font-normal text-[#1E2616]">
                          {isCompressing
                            ? 'Optimizando imagen...'
                            : 'Toca aquí para subir tu foto'}
                        </span>
                        <span className="mt-1 text-[15px] font-light text-[#1E2616]/75">
                          JPG, PNG o foto tomada con tu celular
                        </span>
                      </button>
                    )}
                  </div>

                  {!imageUrl && !useDemoGrayBox && (
                    <button
                      type="button"
                      onClick={() => {
                        setUseDemoGrayBox(true);
                        setErrorMsg('');
                      }}
                      className="mt-2.5 cursor-pointer text-xs font-normal text-[#46562D] underline underline-offset-4"
                    >
                      Probar envío rápido con recuadro gris (sin subir archivo)
                    </button>
                  )}
                </div>

                {/* Paso 2: Sucursal */}
                <div>
                  <span className="font-acumin block text-xl font-normal text-[#1E2616] sm:text-[22px]">
                    2. Elige la sucursal
                  </span>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    {(['Lenca', 'Puerto Montt'] as BranchId[]).map((b) => {
                      const selected = branch === b;
                      return (
                        <button
                          key={b}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setBranch(b)}
                          className={`min-h-[56px] cursor-pointer rounded-full border px-4 py-3 text-[17px] font-normal whitespace-nowrap transition-colors ${
                            selected
                              ? 'border-[#46562D] bg-[#46562D] text-white'
                              : 'border-[#ADB293] bg-white text-[#1E2616] hover:border-[#46562D]'
                          }`}
                        >
                          Sede {b}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Paso 3: Talla y Detalles */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="inquiry-size"
                      className="block text-[17px] font-normal text-[#1E2616]"
                    >
                      Talla aproximada
                    </label>
                    <input
                      id="inquiry-size"
                      type="text"
                      value={size}
                      onChange={(e) => setSize(e.target.value)}
                      placeholder="Ej: M, L, 38"
                      className="mt-2 min-h-[52px] w-full rounded-xl border border-[#ADB293] bg-white px-4 py-2.5 text-[17px] font-light text-[#1E2616]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="inquiry-desc"
                      className="block text-[17px] font-normal text-[#1E2616]"
                    >
                      ¿Qué prenda buscas? *
                    </label>
                    <input
                      id="inquiry-desc"
                      type="text"
                      required
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Ej: Chaleco de lana o pantalón recto"
                      className="mt-2 min-h-[52px] w-full rounded-xl border border-[#ADB293] bg-white px-4 py-2.5 text-[17px] font-light text-[#1E2616]"
                    />
                  </div>
                </div>

                {/* Datos de contacto */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-[16px] font-normal text-[#1E2616]"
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
                      className="mt-1.5 min-h-[50px] w-full rounded-xl border border-[#ADB293] bg-white px-3.5 py-2 text-[16px] font-light text-[#1E2616]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-[16px] font-normal text-[#1E2616]"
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
                      className="mt-1.5 min-h-[50px] w-full rounded-xl border border-[#ADB293] bg-white px-3.5 py-2 text-[16px] font-light text-[#1E2616]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inquiry-phone"
                      className="block text-[16px] font-normal text-[#1E2616]"
                    >
                      Teléfono (opcional)
                    </label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+56 9 ..."
                      className="font-numeric mt-1.5 min-h-[50px] w-full rounded-xl border border-[#ADB293] bg-white px-3.5 py-2 text-[16px] font-light text-[#1E2616]"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <p role="alert" className="text-[16px] font-normal text-[#7B2D20]">
                    * {errorMsg}
                  </p>
                )}

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    className="inline-flex min-h-[56px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#46562D] px-7 py-3.5 text-[17px] font-normal text-white transition-colors hover:bg-[#2B361B]"
                  >
                    <span>Enviar Consulta a Sede {branch}</span>
                    <span aria-hidden="true">→</span>
                  </button>

                  <a
                    href={`https://wa.me/${STORE_SOCIALS.whatsappNumber}?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-full border border-[#46562D] px-6 py-3.5 text-[16px] font-normal text-[#46562D] transition-colors hover:bg-[#46562D]/10"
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
