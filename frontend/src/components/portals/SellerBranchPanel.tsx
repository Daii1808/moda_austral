import { useState } from 'react';
import type {
  BranchId,
  CashClosingRecord,
  InquiryStatus,
  PaymentMethod,
  PhotoInquiry,
  SaleRecord,
  UserAccount,
} from '@/types/platform';
import { formatCLP, formatDateCL, getTodayIsoDate } from '@/data/platformStore';
import { GrayImagePlaceholder } from '@/components/ui/GrayImagePlaceholder';

interface SellerBranchPanelProps {
  user: UserAccount;
  sales: SaleRecord[];
  closings: CashClosingRecord[];
  inquiries: PhotoInquiry[];
  onRegisterSale: (params: {
    branch: BranchId;
    amount: number;
    paymentMethod: PaymentMethod;
    garmentSummary: string;
    sellerName: string;
    sellerEmail: string;
  }) => void;
  onCloseCashRegister: (params: {
    branch: BranchId;
    closedBy: string;
    sellerEmail: string;
    notes: string;
  }) => CashClosingRecord | null;
  onReplyInquiry: (
    inquiryId: string,
    status: InquiryStatus,
    replyMessage: string,
    repliedBy: string
  ) => void;
}

const QUICK_AMOUNTS = [5000, 10000, 15000, 20000];

export function SellerBranchPanel({
  user,
  sales,
  closings,
  inquiries,
  onRegisterSale,
  onCloseCashRegister,
  onReplyInquiry,
}: SellerBranchPanelProps) {
  const branch: BranchId = user.branch ?? 'Lenca';
  const today = getTodayIsoDate();

  const [activeTab, setActiveTab] = useState<'caja' | 'consultas'>('caja');
  const [amountStr, setAmountStr] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Efectivo');
  const [garmentSummary, setGarmentSummary] = useState('');
  const [closingNotes, setClosingNotes] = useState('');
  const [feedbackBanner, setFeedbackBanner] = useState('');

  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [statusDrafts, setStatusDrafts] = useState<Record<string, InquiryStatus>>({});

  const branchTodaySales = sales.filter((s) => s.branch === branch && s.date === today);
  const unclosedTodaySales = branchTodaySales.filter((s) => !s.closingId);
  const branchClosings = closings.filter((c) => c.branch === branch);
  const branchInquiries = inquiries.filter((i) => i.branch === branch);
  const pendingInquiriesCount = branchInquiries.filter((i) => i.status === 'pendiente').length;

  const unclosedTotals = unclosedTodaySales.reduce(
    (acc, s) => {
      acc.total += s.amount;
      if (s.paymentMethod === 'Efectivo') acc.cash += s.amount;
      else if (s.paymentMethod === 'Transferencia') acc.transfer += s.amount;
      else acc.card += s.amount;
      return acc;
    },
    { cash: 0, transfer: 0, card: 0, total: 0 }
  );

  const totalSoldToday = branchTodaySales.reduce((sum, s) => sum + s.amount, 0);

  const handleSaleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = Number(amountStr.replace(/\D/g, ''));
    if (!numericAmount || numericAmount < 500) {
      setFeedbackBanner('Ingresa un monto válido en pesos chilenos (ej: 12000).');
      return;
    }
    if (!garmentSummary.trim()) {
      setFeedbackBanner('Escribe brevemente qué prenda se vendió.');
      return;
    }

    onRegisterSale({
      branch,
      amount: numericAmount,
      paymentMethod,
      garmentSummary,
      sellerName: user.name,
      sellerEmail: user.email,
    });

    setAmountStr('');
    setGarmentSummary('');
    setFeedbackBanner(
      `Venta de ${formatCLP(numericAmount)} (${paymentMethod}) registrada en Sede ${branch}.`
    );
  };

  const handleCloseDay = () => {
    if (unclosedTodaySales.length === 0) {
      setFeedbackBanner('No hay ventas pendientes por cerrar hoy.');
      return;
    }
    const created = onCloseCashRegister({
      branch,
      closedBy: user.name,
      sellerEmail: user.email,
      notes: closingNotes,
    });
    if (created) {
      setClosingNotes('');
      setFeedbackBanner(
        `Caja cerrada correctamente por ${formatCLP(created.totalAmount)}.`
      );
    }
  };

  return (
    <main className="min-h-screen bg-[#E8E9E4] pt-24 pb-20 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Cabecera limpia de Sucursal */}
        <div className="flex flex-col justify-between gap-5 pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-numeric text-xs font-medium tracking-wider uppercase text-[#46562D]">
              Sede {branch} · {formatDateCL(today)} · {user.name}
            </p>
            <h1 className="font-editorial mt-2 text-3xl text-[#1E2616] sm:text-5xl">
              Ventas y Cierre de Caja
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('caja')}
              className={`min-h-[44px] cursor-pointer rounded-full px-5 py-2 text-sm font-normal transition-colors ${
                activeTab === 'caja'
                  ? 'bg-[#46562D] text-[#E8E9E4]'
                  : 'border border-[#ADB293] bg-transparent text-[#1E2616] hover:border-[#46562D]'
              }`}
            >
              Caja del Día
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('consultas')}
              className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-sm font-normal transition-colors ${
                activeTab === 'consultas'
                  ? 'bg-[#46562D] text-[#E8E9E4]'
                  : 'border border-[#ADB293] bg-transparent text-[#1E2616] hover:border-[#46562D]'
              }`}
            >
              <span>Consultas con Foto</span>
              <span className="font-numeric text-xs font-semibold">
                ({pendingInquiriesCount})
              </span>
            </button>
          </div>
        </div>

        {/* Franja Abierta de Totales — Tipografía recta normal 100% legible, cero tarjetas */}
        <div className="grid grid-cols-1 gap-6 border-y border-[#ADB293]/75 py-6 sm:grid-cols-3 sm:divide-x sm:divide-[#ADB293]/55">
          <div className="sm:pr-6">
            <span className="text-xs font-normal tracking-wider uppercase text-[#1E2616]/65">
              Vendido Hoy en Sede {branch}
            </span>
            <p className="font-numeric mt-1.5 text-3xl font-semibold text-[#1E2616] sm:text-4xl">
              {formatCLP(totalSoldToday)}
            </p>
            <span className="font-numeric mt-1 block text-xs text-[#1E2616]/65">
              {branchTodaySales.length} venta(s) ingresadas hoy
            </span>
          </div>

          <div className="sm:px-6">
            <span className="text-xs font-normal tracking-wider uppercase text-[#1E2616]/65">
              Monto Abierto (Por Cerrar)
            </span>
            <p className="font-numeric mt-1.5 text-3xl font-semibold text-[#46562D] sm:text-4xl">
              {formatCLP(unclosedTotals.total)}
            </p>
            <span className="font-numeric mt-1 block text-xs text-[#1E2616]/65">
              Efectivo {formatCLP(unclosedTotals.cash)} · Transf. {formatCLP(unclosedTotals.transfer)}
            </span>
          </div>

          <div className="sm:pl-6">
            <span className="text-xs font-normal tracking-wider uppercase text-[#1E2616]/65">
              Consultas Pendientes ({branch})
            </span>
            <p className="font-numeric mt-1.5 text-3xl font-semibold text-[#1E2616] sm:text-4xl">
              {pendingInquiriesCount}
            </p>
            <span className="font-numeric mt-1 block text-xs text-[#1E2616]/65">
              De {branchInquiries.length} recibidas en esta sucursal
            </span>
          </div>
        </div>

        {feedbackBanner && (
          <div
            role="status"
            className="mt-6 flex items-center justify-between gap-4 border-l-4 border-[#46562D] bg-[#F4F5F1] px-4 py-3 text-sm text-[#1E2616]"
          >
            <span className="font-numeric">{feedbackBanner}</span>
            <button
              type="button"
              onClick={() => setFeedbackBanner('')}
              className="cursor-pointer text-xs underline"
            >
              Cerrar
            </button>
          </div>
        )}

        {activeTab === 'caja' ? (
          <div className="mt-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Columna Izquierda: Registrar Venta + Lista limpia del día */}
            <div className="space-y-12 lg:col-span-7">
              <section>
                <h2 className="font-editorial text-2xl text-[#1E2616] sm:text-3xl">
                  1. Registrar Venta
                </h2>

                <form onSubmit={handleSaleSubmit} className="mt-5 space-y-5">
                  <div>
                    <label
                      htmlFor="sale-amount"
                      className="block text-[15px] font-normal text-[#1E2616]"
                    >
                      Monto en pesos (CLP) *
                    </label>
                    <input
                      id="sale-amount"
                      type="number"
                      min={500}
                      step={100}
                      required
                      value={amountStr}
                      onChange={(e) => setAmountStr(e.target.value)}
                      placeholder="15000"
                      className="font-numeric mt-2 min-h-[52px] w-full rounded-xl border border-[#ADB293] bg-white px-4 py-2.5 text-xl font-medium text-[#1E2616]"
                    />
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {QUICK_AMOUNTS.map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() =>
                            setAmountStr((prev) =>
                              String((Number(prev.replace(/\D/g, '')) || 0) + val)
                            )
                          }
                          className="font-numeric cursor-pointer rounded-full border border-[#ADB293] bg-[#F4F5F1] px-3.5 py-1 text-xs font-medium text-[#46562D] hover:border-[#46562D] hover:bg-[#46562D] hover:text-[#E8E9E4]"
                        >
                          +{formatCLP(val)}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block text-[15px] font-normal text-[#1E2616]">
                      Medio de pago *
                    </span>
                    <div className="mt-2 grid grid-cols-3 gap-2.5">
                      {(['Efectivo', 'Transferencia', 'Tarjeta'] as PaymentMethod[]).map((m) => (
                        <button
                          key={m}
                          type="button"
                          aria-pressed={paymentMethod === m}
                          onClick={() => setPaymentMethod(m)}
                          className={`min-h-[48px] cursor-pointer rounded-xl border px-3 py-2 text-sm font-normal transition-colors ${
                            paymentMethod === m
                              ? 'border-[#46562D] bg-[#46562D] text-[#E8E9E4]'
                              : 'border-[#ADB293] bg-white text-[#1E2616] hover:border-[#46562D]'
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="sale-garment"
                      className="block text-[15px] font-normal text-[#1E2616]"
                    >
                      Prenda o nota breve *
                    </label>
                    <input
                      id="sale-garment"
                      type="text"
                      required
                      value={garmentSummary}
                      onChange={(e) => setGarmentSummary(e.target.value)}
                      placeholder="Ej: Abrigo lana talla M + bufanda"
                      className="mt-2 min-h-[48px] w-full rounded-xl border border-[#ADB293] bg-white px-4 py-2.5 text-[16px] font-light text-[#1E2616]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="min-h-[52px] w-full cursor-pointer rounded-full bg-[#46562D] px-6 py-3 text-[16px] font-normal text-[#E8E9E4] transition-colors hover:bg-[#2B361B] sm:w-auto sm:px-10"
                  >
                    Guardar Venta en Sede {branch}
                  </button>
                </form>
              </section>

              {/* Listado limpio de ventas de hoy */}
              <section className="border-t border-[#ADB293]/65 pt-8">
                <h3 className="font-editorial text-2xl text-[#1E2616]">
                  Ventas Registradas Hoy
                </h3>

                {branchTodaySales.length === 0 ? (
                  <p className="mt-4 text-[15px] font-light text-[#1E2616]/70">
                    Aún no hay ventas ingresadas hoy.
                  </p>
                ) : (
                  <div className="mt-4 divide-y divide-[#ADB293]/50 border-y border-[#ADB293]/50">
                    {branchTodaySales.map((sale) => (
                      <div
                        key={sale.id}
                        className="flex items-center justify-between gap-4 py-3.5"
                      >
                        <div className="min-w-0">
                          <p className="text-[15px] font-normal text-[#1E2616]">
                            {sale.garmentSummary}
                          </p>
                          <p className="font-numeric mt-0.5 text-xs text-[#1E2616]/65">
                            {sale.time} hrs · {sale.paymentMethod}
                            {sale.closingId ? ' · Cerrada' : ' · En turno'}
                          </p>
                        </div>
                        <span className="font-numeric shrink-0 text-base font-semibold text-[#1E2616]">
                          {formatCLP(sale.amount)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>

            {/* Columna Derecha: Cierre de Caja Diario limpio */}
            <div className="space-y-10 lg:col-span-5 lg:border-l lg:border-[#ADB293]/65 lg:pl-10">
              <section>
                <h2 className="font-editorial text-2xl text-[#1E2616] sm:text-3xl">
                  2. Cerrar Caja del Día
                </h2>
                <p className="mt-1 text-sm font-light text-[#1E2616]/75">
                  Revisa la suma automática por medio de pago al terminar la jornada.
                </p>

                <dl className="mt-6 space-y-3 border-y border-[#ADB293]/65 py-5 text-[15px]">
                  <div className="flex justify-between">
                    <dt className="font-light text-[#1E2616]/80">Efectivo:</dt>
                    <dd className="font-numeric font-medium text-[#1E2616]">
                      {formatCLP(unclosedTotals.cash)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="font-light text-[#1E2616]/80">Transferencia:</dt>
                    <dd className="font-numeric font-medium text-[#1E2616]">
                      {formatCLP(unclosedTotals.transfer)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="font-light text-[#1E2616]/80">Tarjeta:</dt>
                    <dd className="font-numeric font-medium text-[#1E2616]">
                      {formatCLP(unclosedTotals.card)}
                    </dd>
                  </div>
                  <div className="flex justify-between border-t border-[#ADB293]/55 pt-3 text-lg">
                    <dt className="font-normal text-[#1E2616]">Total del turno:</dt>
                    <dd className="font-numeric font-semibold text-[#46562D]">
                      {formatCLP(unclosedTotals.total)}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5">
                  <label
                    htmlFor="closing-notes"
                    className="block text-sm font-normal text-[#1E2616]"
                  >
                    Observación de cierre (opcional)
                  </label>
                  <textarea
                    id="closing-notes"
                    rows={2}
                    value={closingNotes}
                    onChange={(e) => setClosingNotes(e.target.value)}
                    placeholder="Ej: Cuadratura sin diferencias."
                    className="mt-2 w-full rounded-xl border border-[#ADB293] bg-white px-3.5 py-2.5 text-sm font-light text-[#1E2616]"
                  />
                </div>

                <button
                  type="button"
                  disabled={unclosedTodaySales.length === 0}
                  onClick={handleCloseDay}
                  className="font-numeric mt-5 min-h-[50px] w-full cursor-pointer rounded-full bg-[#1E2616] px-6 py-3 text-[15px] font-medium text-[#E8E9E4] transition-colors hover:bg-[#46562D] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {unclosedTodaySales.length === 0
                    ? 'Sin ventas pendientes por cerrar'
                    : `Cerrar Caja (${formatCLP(unclosedTotals.total)})`}
                </button>
              </section>

              <section className="border-t border-[#ADB293]/65 pt-7">
                <h3 className="font-editorial text-xl text-[#1E2616]">
                  Cierres Anteriores ({branch})
                </h3>
                <div className="mt-3 divide-y divide-[#ADB293]/45">
                  {branchClosings.slice(0, 4).map((cl) => (
                    <div key={cl.id} className="py-3">
                      <div className="font-numeric flex items-center justify-between text-sm">
                        <span className="text-[#1E2616]">
                          {formatDateCL(cl.date)} · {cl.closedAt}
                        </span>
                        <span className="font-semibold text-[#46562D]">
                          {formatCLP(cl.totalAmount)}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs font-light text-[#1E2616]/70">{cl.notes}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        ) : (
          /* CONSULTAS CON FOTO DE LA SEDE — FILAS ABIERTAS SIN TARJETAS */
          <div className="mt-8 divide-y divide-[#ADB293]/60 border-b border-[#ADB293]/60">
            {branchInquiries.length === 0 ? (
              <p className="py-10 text-center text-lg font-light text-[#1E2616]/75">
                No hay consultas asignadas a Sede {branch}.
              </p>
            ) : (
              branchInquiries.map((inq) => {
                const draftText = replyDrafts[inq.id] ?? inq.replyMessage ?? '';
                const draftStatus =
                  statusDrafts[inq.id] ?? (inq.status === 'pendiente' ? 'disponible' : inq.status);

                return (
                  <article
                    key={inq.id}
                    className="grid grid-cols-1 gap-6 py-8 md:grid-cols-12"
                  >
                    <div className="md:col-span-3">
                      {inq.imageUrl ? (
                        <img
                          src={inq.imageUrl}
                          alt={`Prenda consultada por ${inq.customerName}`}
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
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-numeric text-xs font-medium uppercase text-[#46562D]">
                            {inq.dateLabel} · Talla {inq.size}
                          </span>
                          <span className="text-xs font-medium text-[#1E2616]">
                            Estado:{' '}
                            {inq.status === 'disponible'
                              ? 'Disponible'
                              : inq.status === 'sin_stock'
                                ? 'Sin stock hoy'
                                : 'Pendiente'}
                          </span>
                        </div>

                        <h3 className="mt-1.5 text-lg font-normal text-[#1E2616]">
                          {inq.customerName}{' '}
                          <span className="font-numeric text-sm font-light text-[#1E2616]/70">
                            · {inq.customerPhone}
                          </span>
                        </h3>

                        <p className="mt-2 text-[16px] font-light text-[#1E2616]/90">
                          “{inq.description}”
                        </p>
                      </div>

                      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                        <select
                          value={draftStatus}
                          onChange={(e) =>
                            setStatusDrafts((prev) => ({
                              ...prev,
                              [inq.id]: e.target.value as InquiryStatus,
                            }))
                          }
                          className="min-h-[44px] rounded-xl border border-[#ADB293] bg-white px-3 text-sm text-[#1E2616]"
                        >
                          <option value="disponible">Disponible en sede</option>
                          <option value="sin_stock">Sin stock similar</option>
                        </select>

                        <input
                          type="text"
                          value={draftText}
                          onChange={(e) =>
                            setReplyDrafts((prev) => ({ ...prev, [inq.id]: e.target.value }))
                          }
                          placeholder={`Responder a ${inq.customerName}...`}
                          className="min-h-[44px] flex-1 rounded-xl border border-[#ADB293] bg-white px-4 text-sm font-light text-[#1E2616]"
                        />

                        <button
                          type="button"
                          onClick={() => {
                            if (!draftText.trim()) return;
                            onReplyInquiry(
                              inq.id,
                              draftStatus,
                              draftText,
                              `${user.name} · Sede ${branch}`
                            );
                            setFeedbackBanner(`Respuesta guardada para ${inq.customerName}.`);
                          }}
                          className="min-h-[44px] cursor-pointer rounded-full bg-[#46562D] px-6 py-2 text-sm font-normal whitespace-nowrap text-[#E8E9E4] hover:bg-[#2B361B]"
                        >
                          Responder
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        )}
      </div>
    </main>
  );
}
