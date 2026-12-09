import { useRef, useState } from 'react';
import type {
  BranchId,
  CashClosingRecord,
  InquiryStatus,
  OfferBanner,
  PaymentMethod,
  PhotoInquiry,
  SaleRecord,
  SiteHeadlineConfig,
  UserAccount,
} from '@/types/platform';
import {
  compressUploadedImage,
  CURATED_DRIVE_BANNERS,
  formatCLP,
  formatDateCL,
  getTodayIsoDate,
} from '@/data/platformStore';
import { GrayImagePlaceholder } from '@/components/ui/GrayImagePlaceholder';

interface OwnerAdrianaDashboardProps {
  user: UserAccount;
  sales: SaleRecord[];
  closings: CashClosingRecord[];
  inquiries: PhotoInquiry[];
  banners: OfferBanner[];
  siteConfig: SiteHeadlineConfig;
  onRegisterSale: (params: {
    branch: BranchId;
    amount: number;
    paymentMethod: PaymentMethod;
    garmentSummary: string;
    sellerName: string;
    sellerEmail: string;
  }) => void;
  onSaveSiteConfig: (next: SiteHeadlineConfig) => void;
  onAddBanner: (banner: Omit<OfferBanner, 'id'>) => void;
  onToggleBanner: (bannerId: string) => void;
  onDeleteBanner: (bannerId: string) => void;
  onReplyInquiry: (
    inquiryId: string,
    status: InquiryStatus,
    replyMessage: string,
    repliedBy: string
  ) => void;
  onPreviewLiveSite: () => void;
}

type OwnerTab = 'resumen' | 'cierres' | 'cms' | 'consultas';

export function OwnerAdrianaDashboard({
  user,
  sales,
  closings,
  inquiries,
  banners,
  siteConfig,
  onRegisterSale,
  onSaveSiteConfig,
  onAddBanner,
  onToggleBanner,
  onDeleteBanner,
  onReplyInquiry,
  onPreviewLiveSite,
}: OwnerAdrianaDashboardProps) {
  const today = getTodayIsoDate();
  const currentMonthPrefix = today.slice(0, 7);
  const bannerFileRef = useRef<HTMLInputElement | null>(null);

  const [branchFilter, setBranchFilter] = useState<'Todas' | BranchId>('Todas');
  const [activeTab, setActiveTab] = useState<OwnerTab>('resumen');
  const [toast, setToast] = useState('');

  const [saleBranch, setSaleBranch] = useState<BranchId>('Lenca');
  const [saleAmount, setSaleAmount] = useState('');
  const [saleMethod, setSaleMethod] = useState<PaymentMethod>('Transferencia');
  const [saleDetail, setSaleDetail] = useState('');

  const [headlineDraft, setHeadlineDraft] = useState<SiteHeadlineConfig>(siteConfig);

  const [newBadge, setNewBadge] = useState('Oferta · Moda Austral');
  const [newTitle, setNewTitle] = useState('');
  const [newSubtitle, setNewSubtitle] = useState('');
  const [newScope, setNewScope] = useState<'Ambas Sedes' | BranchId>('Ambas Sedes');
  const [newValidUntil, setNewValidUntil] = useState('Hasta agotar stock semanal');
  const [newBannerImg, setNewBannerImg] = useState<string>('');

  const [replyTexts, setReplyTexts] = useState<Record<string, string>>({});

  const filteredSales = sales.filter(
    (s) => branchFilter === 'Todas' || s.branch === branchFilter
  );
  const filteredClosings = closings.filter(
    (c) => branchFilter === 'Todas' || c.branch === branchFilter
  );
  const filteredInquiries = inquiries.filter(
    (i) => branchFilter === 'Todas' || i.branch === branchFilter
  );

  const monthlySales = filteredSales.filter((s) => s.date.startsWith(currentMonthPrefix));
  const monthlyTotal = monthlySales.reduce((acc, s) => acc + s.amount, 0);

  const lencaMonthly = sales
    .filter((s) => s.branch === 'Lenca' && s.date.startsWith(currentMonthPrefix))
    .reduce((acc, s) => acc + s.amount, 0);
  const pmonttMonthly = sales
    .filter((s) => s.branch === 'Puerto Montt' && s.date.startsWith(currentMonthPrefix))
    .reduce((acc, s) => acc + s.amount, 0);

  const todaySalesTotal = filteredSales
    .filter((s) => s.date === today)
    .reduce((acc, s) => acc + s.amount, 0);

  const pendingInquiries = filteredInquiries.filter((i) => i.status === 'pendiente').length;

  const handleUploadBannerFile = async (file?: File | null) => {
    if (!file) return;
    const dataUrl = await compressUploadedImage(file);
    setNewBannerImg(dataUrl);
  };

  const handleCreateBanner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newSubtitle.trim()) {
      setToast('Completa el título y la descripción de la oferta.');
      return;
    }
    onAddBanner({
      badge: newBadge.trim() || 'Promoción Moda Austral',
      title: newTitle.trim(),
      subtitle: newSubtitle.trim(),
      branchScope: newScope,
      imageUrl: newBannerImg,
      active: true,
      validUntil: newValidUntil.trim() || 'Vigente esta semana',
    });
    setNewTitle('');
    setNewSubtitle('');
    setToast('Banner publicado en vivo en la portada.');
  };

  const handleOwnerQuickSale = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(saleAmount.replace(/\D/g, ''));
    if (!amt || !saleDetail.trim()) return;
    onRegisterSale({
      branch: saleBranch,
      amount: amt,
      paymentMethod: saleMethod,
      garmentSummary: saleDetail,
      sellerName: `${user.name} (Admin)`,
      sellerEmail: user.email,
    });
    setSaleAmount('');
    setSaleDetail('');
    setToast(`Venta de ${formatCLP(amt)} registrada en Sede ${saleBranch}.`);
  };

  return (
    <main className="min-h-screen bg-[#E8E9E4] pt-24 pb-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Cabecera limpia Adriana */}
        <div className="flex flex-col justify-between gap-5 pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-normal tracking-[0.16em] uppercase text-[#46562D]">
              Administración General · Adriana Navarro
            </p>
            <h1 className="font-editorial mt-2 text-3xl text-[#1E2616] sm:text-5xl">
              Control de Sedes y Página Web
            </h1>
          </div>

          {/* Filtro por Sede */}
          <div className="flex flex-wrap items-center gap-2">
            {(['Todas', 'Lenca', 'Puerto Montt'] as const).map((scope) => (
              <button
                key={scope}
                type="button"
                onClick={() => setBranchFilter(scope)}
                className={`min-h-[42px] cursor-pointer rounded-full px-4 py-2 text-sm font-normal whitespace-nowrap transition-colors ${
                  branchFilter === scope
                    ? 'bg-[#46562D] text-[#E8E9E4]'
                    : 'border border-[#ADB293] bg-transparent text-[#1E2616] hover:border-[#46562D]'
                }`}
              >
                {scope === 'Todas' ? 'Ambas Sedes' : `Sede ${scope}`}
              </button>
            ))}
          </div>
        </div>

        {/* Franja Abierta de Totales (Sin tarjetas encajonadas · Números rectos y nítidos) */}
        <div className="grid grid-cols-1 gap-6 border-y border-[#ADB293]/75 py-6 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[#ADB293]/55">
          <div className="lg:pr-6">
            <span className="text-xs font-normal tracking-wider uppercase text-[#1E2616]/65">
              Plata Mensual ({branchFilter === 'Todas' ? 'Total' : branchFilter})
            </span>
            <p className="font-numeric mt-1.5 text-3xl font-semibold text-[#1E2616] sm:text-4xl">
              {formatCLP(monthlyTotal)}
            </p>
            <p className="font-numeric mt-1 text-xs text-[#1E2616]/70">
              Lenca {formatCLP(lencaMonthly)} · P. Montt {formatCLP(pmonttMonthly)}
            </p>
          </div>

          <div className="lg:px-6">
            <span className="text-xs font-normal tracking-wider uppercase text-[#1E2616]/65">
              Ventas de Hoy ({formatDateCL(today)})
            </span>
            <p className="font-numeric mt-1.5 text-3xl font-semibold text-[#46562D] sm:text-4xl">
              {formatCLP(todaySalesTotal)}
            </p>
            <p className="mt-1 text-xs font-light text-[#1E2616]/70">
              Suma actualizada de mostradores
            </p>
          </div>

          <div className="lg:px-6">
            <span className="text-xs font-normal tracking-wider uppercase text-[#1E2616]/65">
              Cierres de Caja del Mes
            </span>
            <p className="font-numeric mt-1.5 text-3xl font-semibold text-[#1E2616] sm:text-4xl">
              {filteredClosings.length}
            </p>
            <p className="mt-1 text-xs font-light text-[#1E2616]/70">
              Arqueos diarios respaldados
            </p>
          </div>

          <div className="lg:pl-6">
            <span className="text-xs font-normal tracking-wider uppercase text-[#1E2616]/65">
              Consultas con Foto
            </span>
            <p className="font-numeric mt-1.5 text-3xl font-semibold text-[#1E2616] sm:text-4xl">
              {pendingInquiries} <span className="text-lg font-normal">pendientes</span>
            </p>
            <p className="font-numeric mt-1 text-xs text-[#1E2616]/70">
              {banners.filter((b) => b.active).length} oferta(s) activas en portada
            </p>
          </div>
        </div>

        {/* Navegación Interna Simple */}
        <div className="mt-7 flex flex-wrap gap-2 border-b border-[#ADB293]/60 pb-5">
          {[
            { id: 'resumen', label: 'Ventas Diarias' },
            { id: 'cierres', label: 'Cierres de Caja' },
            { id: 'cms', label: 'Banners y Textos Web' },
            { id: 'consultas', label: `Consultas (${filteredInquiries.length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id as OwnerTab)}
              className={`min-h-[42px] cursor-pointer rounded-full px-5 py-2 text-sm font-normal whitespace-nowrap transition-colors ${
                activeTab === t.id
                  ? 'bg-[#1E2616] text-[#E8E9E4]'
                  : 'border border-[#ADB293]/80 bg-transparent text-[#1E2616] hover:border-[#1E2616]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {toast && (
          <div
            role="status"
            className="mt-6 flex items-center justify-between gap-4 border-l-4 border-[#46562D] bg-[#F4F5F1] px-4 py-3 text-sm text-[#1E2616]"
          >
            <span className="font-numeric">{toast}</span>
            <button
              type="button"
              onClick={() => setToast('')}
              className="cursor-pointer text-xs underline"
            >
              Cerrar
            </button>
          </div>
        )}

        {/* VISTA 1: VENTAS DIARIAS (Tabla Desktop impecable sin cortar Puerto Montt + Lista Móvil) */}
        {activeTab === 'resumen' && (
          <div className="mt-9 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <section className="lg:col-span-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-editorial text-2xl text-[#1E2616] sm:text-3xl">
                  Historial de Ventas
                </h2>
                <span className="font-numeric text-xs text-[#1E2616]/65">
                  {filteredSales.length} movimientos
                </span>
              </div>

              {/* Vista Móvil (< md): Filas limpias apiladas sin cortes ni scroll forzado */}
              <div className="mt-4 divide-y divide-[#ADB293]/55 border-y border-[#ADB293]/60 md:hidden">
                {filteredSales.map((s) => (
                  <div key={s.id} className="py-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap text-[#1E2616]">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            s.branch === 'Lenca' ? 'bg-[#46562D]' : 'bg-[#556386]'
                          }`}
                        />
                        Sede {s.branch}
                      </span>
                      <span className="font-numeric text-base font-semibold text-[#1E2616]">
                        {formatCLP(s.amount)}
                      </span>
                    </div>
                    <p className="mt-1 text-[15px] font-light text-[#1E2616]">
                      {s.garmentSummary}
                    </p>
                    <p className="font-numeric mt-1 text-xs text-[#1E2616]/65">
                      {formatDateCL(s.date)} · {s.time} · {s.paymentMethod} · {s.sellerName}
                    </p>
                  </div>
                ))}
              </div>

              {/* Vista Desktop (md+): Tabla abierta con Sede Puerto Montt en una sola línea limpia */}
              <div className="mt-5 hidden overflow-x-auto md:block">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#ADB293]/75 text-xs tracking-wider uppercase text-[#1E2616]/65">
                      <th className="py-3 pr-4 font-normal whitespace-nowrap">Fecha</th>
                      <th className="py-3 pr-5 font-normal whitespace-nowrap">Sucursal</th>
                      <th className="py-3 pr-4 font-normal">Detalle de Venta</th>
                      <th className="py-3 pr-4 font-normal whitespace-nowrap">Pago</th>
                      <th className="py-3 text-right font-normal whitespace-nowrap">Monto</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ADB293]/45">
                    {filteredSales.map((s) => (
                      <tr key={s.id} className="transition-colors hover:bg-[#F4F5F1]/70">
                        <td className="font-numeric py-3.5 pr-4 whitespace-nowrap text-xs text-[#1E2616]/80">
                          {formatDateCL(s.date)} · {s.time}
                        </td>
                        <td className="py-3.5 pr-5 whitespace-nowrap">
                          <span className="inline-flex items-center gap-2 text-sm font-normal whitespace-nowrap text-[#1E2616]">
                            <span
                              className={`h-2 w-2 shrink-0 rounded-full ${
                                s.branch === 'Lenca' ? 'bg-[#46562D]' : 'bg-[#556386]'
                              }`}
                              aria-hidden="true"
                            />
                            <span>Sede {s.branch}</span>
                          </span>
                        </td>
                        <td className="py-3.5 pr-4 font-light text-[#1E2616]">
                          <span>{s.garmentSummary}</span>
                          <span className="block text-xs text-[#1E2616]/55">
                            {s.sellerName}
                          </span>
                        </td>
                        <td className="py-3.5 pr-4 whitespace-nowrap font-light text-[#1E2616]/85">
                          {s.paymentMethod}
                        </td>
                        <td className="font-numeric py-3.5 text-right text-[15px] font-semibold whitespace-nowrap text-[#1E2616]">
                          {formatCLP(s.amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Registro directo sin tarjeta envolvente */}
            <section className="border-t border-[#ADB293]/65 pt-8 lg:col-span-4 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
              <h3 className="font-editorial text-2xl text-[#1E2616]">
                Registrar Venta Directa
              </h3>
              <p className="mt-1 text-sm font-light text-[#1E2616]/70">
                Para ventas cerradas por WhatsApp o ferias.
              </p>

              <form onSubmit={handleOwnerQuickSale} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs uppercase text-[#1E2616]/70">Sucursal</label>
                  <select
                    value={saleBranch}
                    onChange={(e) => setSaleBranch(e.target.value as BranchId)}
                    className="mt-1 min-h-[44px] w-full rounded-xl border border-[#ADB293] bg-white px-3 text-sm"
                  >
                    <option value="Lenca">Sede Lenca</option>
                    <option value="Puerto Montt">Sede Puerto Montt</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase text-[#1E2616]/70">Monto CLP</label>
                  <input
                    type="number"
                    required
                    min={500}
                    value={saleAmount}
                    onChange={(e) => setSaleAmount(e.target.value)}
                    placeholder="22000"
                    className="font-numeric mt-1 min-h-[46px] w-full rounded-xl border border-[#ADB293] bg-white px-3.5 text-base font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase text-[#1E2616]/70">Medio de Pago</label>
                  <select
                    value={saleMethod}
                    onChange={(e) => setSaleMethod(e.target.value as PaymentMethod)}
                    className="mt-1 min-h-[44px] w-full rounded-xl border border-[#ADB293] bg-white px-3 text-sm"
                  >
                    <option value="Transferencia">Transferencia</option>
                    <option value="Efectivo">Efectivo</option>
                    <option value="Tarjeta">Tarjeta</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase text-[#1E2616]/70">Prenda / Detalle</label>
                  <input
                    type="text"
                    required
                    value={saleDetail}
                    onChange={(e) => setSaleDetail(e.target.value)}
                    placeholder="Ej: Abrigo lana reservado por Instagram"
                    className="mt-1 min-h-[44px] w-full rounded-xl border border-[#ADB293] bg-white px-3.5 text-sm font-light"
                  />
                </div>

                <button
                  type="submit"
                  className="min-h-[48px] w-full cursor-pointer rounded-full bg-[#46562D] px-5 py-2.5 text-sm font-normal text-[#E8E9E4] hover:bg-[#2B361B]"
                >
                  Agregar Venta
                </button>
              </form>
            </section>
          </div>
        )}

        {/* VISTA 2: AUDITORÍA DE CIERRES DE CAJA (Responsiva móvil + Tabla Desktop limpia) */}
        {activeTab === 'cierres' && (
          <section className="mt-9">
            <h2 className="font-editorial text-2xl text-[#1E2616] sm:text-3xl">
              Cierres de Caja por Sucursal
            </h2>

            {/* Vista Móvil (< md) */}
            <div className="mt-5 divide-y divide-[#ADB293]/55 border-y border-[#ADB293]/60 md:hidden">
              {filteredClosings.map((c) => (
                <div key={c.id} className="py-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap text-[#1E2616]">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          c.branch === 'Lenca' ? 'bg-[#46562D]' : 'bg-[#556386]'
                        }`}
                      />
                      Sede {c.branch}
                    </span>
                    <span className="font-numeric text-base font-semibold text-[#46562D]">
                      {formatCLP(c.totalAmount)}
                    </span>
                  </div>
                  <p className="font-numeric mt-1 text-xs text-[#1E2616]/70">
                    {formatDateCL(c.date)} · {c.closedAt} · {c.closedBy}
                  </p>
                  <p className="font-numeric mt-1 text-xs text-[#1E2616]/80">
                    Efec. {formatCLP(c.cashTotal)} · Transf. {formatCLP(c.transferTotal)} · Tarj. {formatCLP(c.cardTotal)}
                  </p>
                  <p className="mt-1 text-xs font-light text-[#1E2616]/70">{c.notes}</p>
                </div>
              ))}
            </div>

            {/* Vista Desktop (md+) */}
            <div className="mt-5 hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#ADB293]/75 text-xs tracking-wider uppercase text-[#1E2616]/65">
                    <th className="py-3 pr-4 font-normal whitespace-nowrap">Fecha y Hora</th>
                    <th className="py-3 pr-5 font-normal whitespace-nowrap">Sucursal</th>
                    <th className="py-3 pr-4 font-normal whitespace-nowrap">Encargada</th>
                    <th className="py-3 pr-4 text-right font-normal whitespace-nowrap">Efectivo</th>
                    <th className="py-3 pr-4 text-right font-normal whitespace-nowrap">Transf.</th>
                    <th className="py-3 pr-4 text-right font-normal whitespace-nowrap">Tarjeta</th>
                    <th className="py-3 pr-5 text-right font-normal whitespace-nowrap">Total Cierre</th>
                    <th className="py-3 font-normal">Observación</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ADB293]/45">
                  {filteredClosings.map((c) => (
                    <tr key={c.id} className="hover:bg-[#F4F5F1]/70">
                      <td className="font-numeric py-4 pr-4 whitespace-nowrap text-xs text-[#1E2616]/80">
                        {formatDateCL(c.date)} · {c.closedAt}
                      </td>
                      <td className="py-4 pr-5 whitespace-nowrap">
                        <span className="inline-flex items-center gap-2 font-normal whitespace-nowrap text-[#1E2616]">
                          <span
                            className={`h-2 w-2 shrink-0 rounded-full ${
                              c.branch === 'Lenca' ? 'bg-[#46562D]' : 'bg-[#556386]'
                            }`}
                          />
                          <span>Sede {c.branch}</span>
                        </span>
                      </td>
                      <td className="py-4 pr-4 whitespace-nowrap font-light">{c.closedBy}</td>
                      <td className="font-numeric py-4 pr-4 text-right whitespace-nowrap text-[#1E2616]/85">
                        {formatCLP(c.cashTotal)}
                      </td>
                      <td className="font-numeric py-4 pr-4 text-right whitespace-nowrap text-[#1E2616]/85">
                        {formatCLP(c.transferTotal)}
                      </td>
                      <td className="font-numeric py-4 pr-4 text-right whitespace-nowrap text-[#1E2616]/85">
                        {formatCLP(c.cardTotal)}
                      </td>
                      <td className="font-numeric py-4 pr-5 text-right text-[15px] font-semibold whitespace-nowrap text-[#46562D]">
                        {formatCLP(c.totalAmount)}
                      </td>
                      <td className="max-w-xs py-4 text-xs font-light text-[#1E2616]/75">
                        {c.notes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* VISTA 3: CMS BANNERS Y TEXTOS WEB (Abierto, sin cajas anidadas) */}
        {activeTab === 'cms' && (
          <div className="mt-9 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="space-y-12 lg:col-span-6">
              <section>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-editorial text-2xl text-[#1E2616] sm:text-3xl">
                    Nuevo Banner de Oferta
                  </h2>
                  <button
                    type="button"
                    onClick={onPreviewLiveSite}
                    className="cursor-pointer text-sm font-normal text-[#46562D] underline underline-offset-4"
                  >
                    Ver página en vivo ↗
                  </button>
                </div>

                <form onSubmit={handleCreateBanner} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs uppercase text-[#1E2616]/70">
                        Sucursal
                      </label>
                      <select
                        value={newScope}
                        onChange={(e) =>
                          setNewScope(e.target.value as 'Ambas Sedes' | BranchId)
                        }
                        className="mt-1 min-h-[44px] w-full rounded-xl border border-[#ADB293] bg-white px-3 text-sm"
                      >
                        <option value="Ambas Sedes">Ambas Sedes</option>
                        <option value="Lenca">Sede Lenca</option>
                        <option value="Puerto Montt">Sede Puerto Montt</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs uppercase text-[#1E2616]/70">
                        Etiqueta Superior
                      </label>
                      <input
                        type="text"
                        value={newBadge}
                        onChange={(e) => setNewBadge(e.target.value)}
                        className="mt-1 min-h-[44px] w-full rounded-xl border border-[#ADB293] bg-white px-3.5 text-sm font-light"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase text-[#1E2616]/70">
                      Título de la Oferta *
                    </label>
                    <input
                      type="text"
                      required
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="Ej: Descuento en Chalecos y Abrigos"
                      className="mt-1 min-h-[46px] w-full rounded-xl border border-[#ADB293] bg-white px-3.5 text-[15px] font-light"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase text-[#1E2616]/70">
                      Descripción *
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={newSubtitle}
                      onChange={(e) => setNewSubtitle(e.target.value)}
                      placeholder="Detalle de la promoción para los clientes."
                      className="mt-1 w-full rounded-xl border border-[#ADB293] bg-white px-3.5 py-2 text-[15px] font-light"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase text-[#1E2616]/70">Vigencia</label>
                    <input
                      type="text"
                      value={newValidUntil}
                      onChange={(e) => setNewValidUntil(e.target.value)}
                      className="mt-1 min-h-[42px] w-full rounded-xl border border-[#ADB293] bg-white px-3.5 text-sm font-light"
                    />
                  </div>

                  <div>
                    <span className="block text-xs uppercase text-[#1E2616]/70">
                      Fotografía del Banner (opcional · gris por defecto)
                    </span>
                    <input
                      ref={bannerFileRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleUploadBannerFile(e.target.files?.[0])}
                      className="sr-only"
                    />
                    <div className="mt-2 flex items-center gap-4">
                      {newBannerImg ? (
                        <img
                          src={newBannerImg}
                          alt="Vista previa banner"
                          className="h-20 w-32 rounded-xl object-cover"
                        />
                      ) : (
                        <div className="w-32 overflow-hidden rounded-xl">
                          <GrayImagePlaceholder label="En gris" aspectClassName="aspect-[16/10]" />
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => bannerFileRef.current?.click()}
                        className="cursor-pointer rounded-full border border-[#46562D] px-4 py-2 text-xs font-normal text-[#46562D] hover:bg-[#46562D]/10"
                      >
                        Subir imagen propia
                      </button>
                      {newBannerImg && (
                        <button
                          type="button"
                          onClick={() => setNewBannerImg('')}
                          className="cursor-pointer text-xs text-[#1E2616]/70 underline"
                        >
                          Quitar imagen
                        </button>
                      )}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {CURATED_DRIVE_BANNERS.map((p) => (
                        <button
                          key={p.url}
                          type="button"
                          onClick={() => setNewBannerImg(p.url)}
                          className={`min-h-[34px] cursor-pointer rounded-full border px-3 py-1 text-xs ${
                            newBannerImg === p.url
                              ? 'border-[#3D4C26] bg-[#3D4C26] font-medium text-white'
                              : 'border-[#979E7E] bg-white text-[#171E10]'
                          }`}
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="min-h-[48px] cursor-pointer rounded-full bg-[#46562D] px-7 py-3 text-sm font-normal text-[#E8E9E4] hover:bg-[#2B361B]"
                  >
                    Publicar Oferta en Portada
                  </button>
                </form>
              </section>

              <section className="border-t border-[#ADB293]/65 pt-8">
                <h3 className="font-editorial text-2xl text-[#1E2616]">
                  Textos Principales de Inicio
                </h3>
                <div className="mt-4 space-y-4">
                  <div>
                    <label className="block text-xs uppercase text-[#1E2616]/70">
                      Aviso Superior
                    </label>
                    <input
                      type="text"
                      value={headlineDraft.topAnnouncement}
                      onChange={(e) =>
                        setHeadlineDraft({ ...headlineDraft, topAnnouncement: e.target.value })
                      }
                      className="mt-1 min-h-[44px] w-full rounded-xl border border-[#ADB293] bg-white px-3.5 text-sm font-light"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase text-[#1E2616]/70">
                      Título Manuscrito Portada
                    </label>
                    <input
                      type="text"
                      value={headlineDraft.heroTagline}
                      onChange={(e) =>
                        setHeadlineDraft({ ...headlineDraft, heroTagline: e.target.value })
                      }
                      className="mt-1 min-h-[44px] w-full rounded-xl border border-[#ADB293] bg-white px-3.5 text-sm font-light"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase text-[#1E2616]/70">
                      Párrafo de Portada
                    </label>
                    <textarea
                      rows={2}
                      value={headlineDraft.heroSubtext}
                      onChange={(e) =>
                        setHeadlineDraft({ ...headlineDraft, heroSubtext: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#ADB293] bg-white px-3.5 py-2 text-sm font-light"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSaveSiteConfig(headlineDraft);
                      setToast('Textos de inicio guardados.');
                    }}
                    className="min-h-[44px] cursor-pointer rounded-full border border-[#46562D] px-6 py-2 text-sm font-normal text-[#46562D] hover:bg-[#46562D] hover:text-[#E8E9E4]"
                  >
                    Guardar Textos
                  </button>
                </div>
              </section>
            </div>

            <section className="lg:col-span-6 lg:border-l lg:border-[#ADB293]/65 lg:pl-10">
              <h2 className="font-editorial text-2xl text-[#1E2616] sm:text-3xl">
                Ofertas Cargadas ({banners.length})
              </h2>

              <div className="mt-5 divide-y divide-[#ADB293]/55 border-y border-[#ADB293]/60">
                {banners.map((b) => (
                  <article
                    key={b.id}
                    className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center"
                  >
                    {b.imageUrl ? (
                      <img
                        src={b.imageUrl}
                        alt={b.title}
                        className="h-24 w-full shrink-0 rounded-xl object-cover sm:w-36"
                      />
                    ) : (
                      <div className="w-full shrink-0 overflow-hidden rounded-xl sm:w-36">
                        <GrayImagePlaceholder label="En gris" aspectClassName="aspect-[16/10]" />
                      </div>
                    )}
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-normal uppercase text-[#46562D]">
                          {b.branchScope}
                        </span>
                        <span className="font-medium text-[#1E2616]/75">
                          {b.active ? 'Activa en web' : 'Oculta'}
                        </span>
                      </div>
                      <h3 className="font-editorial mt-1 text-xl text-[#1E2616]">{b.title}</h3>
                      <p className="mt-1 text-sm font-light text-[#1E2616]/80">{b.subtitle}</p>
                      <div className="mt-3 flex items-center gap-4 text-xs">
                        <button
                          type="button"
                          onClick={() => onToggleBanner(b.id)}
                          className="cursor-pointer font-normal text-[#46562D] underline underline-offset-4"
                        >
                          {b.active ? 'Pausar oferta' : 'Activar oferta'}
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteBanner(b.id)}
                          className="cursor-pointer font-light text-[#7B2D20] hover:underline"
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* VISTA 4: CONSULTAS CON FOTO — FILAS LIMPIAS SIN CAJAS ANIDADAS */}
        {activeTab === 'consultas' && (
          <div className="mt-8 divide-y divide-[#ADB293]/60 border-b border-[#ADB293]/60">
            {filteredInquiries.map((inq) => {
              const currentText = replyTexts[inq.id] ?? inq.replyMessage ?? '';
              return (
                <article
                  key={inq.id}
                  className="grid grid-cols-1 gap-6 py-8 md:grid-cols-12"
                >
                  <div className="md:col-span-3">
                    {inq.imageUrl ? (
                      <img
                        src={inq.imageUrl}
                        alt={inq.description}
                        className="aspect-square w-full max-w-[220px] rounded-xl object-cover"
                      />
                    ) : (
                      <div className="w-full max-w-[220px] overflow-hidden rounded-xl">
                        <GrayImagePlaceholder label="Referencia" aspectClassName="aspect-square" />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col justify-between md:col-span-9">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-normal uppercase whitespace-nowrap text-[#46562D]">
                          Sede {inq.branch} · Talla {inq.size}
                        </span>
                        <span className="font-numeric text-[#1E2616]/65">{inq.dateLabel}</span>
                      </div>
                      <h3 className="mt-1.5 text-lg font-normal text-[#1E2616]">
                        {inq.customerName}{' '}
                        <span className="font-numeric text-sm font-light text-[#1E2616]/70">
                          · {inq.customerEmail} · {inq.customerPhone}
                        </span>
                      </h3>
                      <p className="mt-2 text-[16px] font-light text-[#1E2616]/90">
                        “{inq.description}”
                      </p>
                      {inq.replyMessage && (
                        <p className="mt-3 border-l-2 border-[#46562D] pl-3 text-sm font-light text-[#1E2616]/85">
                          <strong className="font-normal">{inq.repliedBy}:</strong>{' '}
                          {inq.replyMessage}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                      <input
                        type="text"
                        value={currentText}
                        onChange={(e) =>
                          setReplyTexts((prev) => ({ ...prev, [inq.id]: e.target.value }))
                        }
                        placeholder="Escribir respuesta..."
                        className="min-h-[44px] flex-1 rounded-xl border border-[#ADB293] bg-white px-4 text-sm font-light"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (!currentText.trim()) return;
                          onReplyInquiry(
                            inq.id,
                            'disponible',
                            currentText,
                            'Adriana Navarro (Dueña)'
                          );
                          setToast(`Respuesta guardada para ${inq.customerName}.`);
                        }}
                        className="min-h-[44px] cursor-pointer rounded-full bg-[#46562D] px-6 py-2 text-sm font-normal whitespace-nowrap text-[#E8E9E4] hover:bg-[#2B361B]"
                      >
                        Guardar Respuesta
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
