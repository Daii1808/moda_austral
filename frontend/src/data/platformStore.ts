import type {
  BranchDetail,
  BranchId,
  CashClosingRecord,
  InquiryStatus,
  OfferBanner,
  PaymentMethod,
  PhotoInquiry,
  PlatformState,
  SaleRecord,
  SiteHeadlineConfig,
  UserAccount,
} from '@/types/platform';

const STORAGE_KEY = 'moda_austral_botanico_v4';
const SESSION_KEY = 'moda_austral_active_user_v1';

export const DRIVE_HD_GALLERY = [
  {
    id: 'esp-pantalones',
    tag: 'Vestuario Diario',
    title: 'Pantalones, Cargos y Tonos Tierra',
    caption: 'Cortes cómodos y telas resistentes seleccionadas por talla en ambas sucursales.',
    imageUrl: '/images/drive/espacio-pantalones-colores.jpg',
  },
  {
    id: 'esp-denim',
    tag: 'Mezclilla Seleccionada',
    title: 'Línea Denim y Jeans Clásicos',
    caption: 'Variedad permanente de lavados, tiros y tallas revisadas prenda por prenda.',
    imageUrl: '/images/drive/espacio-denim-mezclilla.jpg',
  },
  {
    id: 'esp-camisas',
    tag: 'Media Estación',
    title: 'Camisas, Blusas y Polos',
    caption: 'Prendas frescas de algodón y fibras livianas listas para combinar.',
    imageUrl: '/images/drive/espacio-camisas-estacion.jpg',
  },
  {
    id: 'esp-abrigos',
    tag: 'Clima Austral',
    title: 'Parkas, Chaquetas y Abrigo',
    caption: 'Capas térmicas e impermeables pensadas para la lluvia y el frío del sur.',
    imageUrl: '/images/drive/espacio-abrigos-sur.jpg',
  },
  {
    id: 'esp-bolsos',
    tag: 'Complementos',
    title: 'Carteras, Bolsos y Mochilas',
    caption: 'Accesorios funcionales de uso diario en cuero ecológico, lona y texturas.',
    imageUrl: '/images/drive/espacio-bolsos-mochilas.jpg',
  },
  {
    id: 'esp-calzado',
    tag: 'Calzado y Hogar',
    title: 'Zapatillas Urbanas y Ropa de Cama',
    caption: 'Calzado seleccionado en excelente estado junto a textiles y cobertores de hogar.',
    imageUrl: '/images/drive/espacio-calzado-urbano.jpg',
  },
] as const;

export const CURATED_DRIVE_BANNERS = [
  { label: 'Blusas y Tejidos Livianos', url: '/images/drive/oferta-todo-mil.jpg' },
  { label: 'Chaquetas y Camisas Estación', url: '/images/drive/oferta-tres-por-diez.jpg' },
  { label: 'Pantalones Tonos Tierra', url: '/images/drive/espacio-pantalones-colores.jpg' },
  { label: 'Perchero Denim y Jeans', url: '/images/drive/espacio-denim-mezclilla.jpg' },
  { label: 'Textiles y Ropa de Hogar', url: '/images/drive/espacio-textiles-hogar.jpg' },
] as const;

export const STORE_SOCIALS = {
  whatsappNumber: '56944704389',
  whatsappDisplay: '+56 9 4470 4389',
  instagramHandle: '@modaaus',
  instagramUrl: 'https://www.instagram.com/modaaus',
  tiktokHandle: '@modaaus',
  tiktokUrl: 'https://www.tiktok.com/@modaaus',
  facebookName: 'ModaAus Navarro',
  facebookUrl: 'https://www.facebook.com/search/top?q=ModaAus%20Navarro',
} as const;

export const BRANCHES: BranchDetail[] = [
  {
    id: 'Lenca',
    name: 'Sede Lenca',
    badge: 'Casa Matriz · Carretera Austral',
    sector: 'Carretera Austral Km 32 · Sector Lenca',
    address: 'Carretera Austral Km 32 (98QH+MW), Lenca, Puerto Montt, Región de Los Lagos',
    schedule: 'Martes a Sábado: 11:00 a 19:00 hrs · Domingo: 11:30 a 17:30 hrs',
    reference: 'Ubicación oficial Moda Austral en Ruta 7 (Carretera Austral Km 32), sector costero de Lenca.',
    specialties: 'Tejidos a crochet, abrigos de estación, vestuario familiar y accesorios.',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Moda+Austral+Carr.+Austral+Km32+Lenca+Puerto+Montt',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Moda+Austral,+Carr.+Austral+Km32,+Lenca,+Puerto+Montt&hl=es&z=15&output=embed',
  },
  {
    id: 'Puerto Montt',
    name: 'Sede Puerto Montt',
    badge: 'Sucursal Centro · Torre Campanario',
    sector: 'Torre Campanario · Of. 306, Puerto Montt',
    address: 'Torre Campanario, Of. 306 (Benavente 550, Centro), Puerto Montt',
    schedule: 'Lunes a Sábado: 10:30 a 19:30 hrs · Domingo: Cerrado',
    reference: 'Edificio Torre Campanario, Oficina 306, pleno centro de Puerto Montt.',
    specialties: 'Denim seleccionado, calzado reacondicionado, chaquetas, bolsos y vestuario.',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Torre+Campanario,+Benavente+550,+Puerto+Montt,+Chile',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Torre+Campanario,+Puerto+Montt,+Chile&hl=es&z=16&output=embed',
  },
];

export const DEMO_ACCOUNTS: UserAccount[] = [
  {
    id: 'usr-owner-adriana',
    email: 'admin@modaaustral.cl',
    passwordHint: 'austral2026',
    name: 'Adriana Navarro',
    role: 'owner',
    roleLabel: 'Dueña · Gestión Global y Web',
    phone: '+56 9 4470 4389',
  },
  {
    id: 'usr-seller-lenca',
    email: 'vendedora@modaaustral.cl',
    aliases: ['lenca@modaaustral.cl'],
    passwordHint: 'lenca2026',
    name: 'Camila Soto',
    role: 'seller',
    roleLabel: 'Encargada · Sede Lenca',
    branch: 'Lenca',
  },
  {
    id: 'usr-seller-pmontt',
    email: 'puertomontt@modaaustral.cl',
    passwordHint: 'pmontt2026',
    name: 'Valentina Rojas',
    role: 'seller',
    roleLabel: 'Encargada · Sede Puerto Montt',
    branch: 'Puerto Montt',
  },
  {
    id: 'usr-customer-1',
    email: 'cliente1@gmail.com',
    passwordHint: 'cliente2026',
    name: 'Carolina Muñoz',
    role: 'customer',
    roleLabel: 'Clienta Registrada',
    phone: '+56 9 8234 1190',
  },
];

function getIsoDateOffset(daysOffset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTodayIsoDate(): string {
  return getIsoDateOffset(0);
}

export function formatCLP(amount: number): string {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDateCL(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('es-CL', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function buildInitialSeedState(): PlatformState {
  const today = getIsoDateOffset(0);
  const d1 = getIsoDateOffset(-1);
  const d2 = getIsoDateOffset(-2);
  const d4 = getIsoDateOffset(-4);
  const d7 = getIsoDateOffset(-7);

  const sales: SaleRecord[] = [
    {
      id: 'sale-today-1',
      date: today,
      time: '11:25',
      branch: 'Lenca',
      amount: 10000,
      paymentMethod: 'Transferencia',
      garmentSummary: 'Promo 3 prendas por $10.000 (2 chalecos + blusa)',
      sellerName: 'Camila Soto',
      sellerEmail: 'vendedora@modaaustral.cl',
    },
    {
      id: 'sale-today-2',
      date: today,
      time: '12:40',
      branch: 'Lenca',
      amount: 5000,
      paymentMethod: 'Efectivo',
      garmentSummary: '5 prendas perchero Todo a $1.000',
      sellerName: 'Camila Soto',
      sellerEmail: 'vendedora@modaaustral.cl',
    },
    {
      id: 'sale-today-3',
      date: today,
      time: '11:10',
      branch: 'Puerto Montt',
      amount: 20000,
      paymentMethod: 'Tarjeta',
      garmentSummary: '2 packs 3 prendas por $10.000 (jeans y polerones)',
      sellerName: 'Valentina Rojas',
      sellerEmail: 'puertomontt@modaaustral.cl',
    },
    {
      id: 'sale-today-4',
      date: today,
      time: '13:15',
      branch: 'Puerto Montt',
      amount: 8000,
      paymentMethod: 'Efectivo',
      garmentSummary: '8 prendas selección Todo a $1.000',
      sellerName: 'Valentina Rojas',
      sellerEmail: 'puertomontt@modaaustral.cl',
    },
    {
      id: 'sale-d1-l1',
      date: d1,
      time: '12:15',
      branch: 'Lenca',
      amount: 30000,
      paymentMethod: 'Tarjeta',
      garmentSummary: '3 packs promoción 3 x $10.000 vestuario familiar',
      sellerName: 'Camila Soto',
      sellerEmail: 'vendedora@modaaustral.cl',
      closingId: 'close-d1-lenca',
    },
    {
      id: 'sale-d1-l2',
      date: d1,
      time: '16:30',
      branch: 'Lenca',
      amount: 14000,
      paymentMethod: 'Efectivo',
      garmentSummary: 'Perchero Todo a $1.000 + pack 3 x $10.000',
      sellerName: 'Camila Soto',
      sellerEmail: 'vendedora@modaaustral.cl',
      closingId: 'close-d1-lenca',
    },
    {
      id: 'sale-d1-p1',
      date: d1,
      time: '11:50',
      branch: 'Puerto Montt',
      amount: 25000,
      paymentMethod: 'Tarjeta',
      garmentSummary: '2 packs 3 x $10.000 + 5 prendas a $1.000',
      sellerName: 'Valentina Rojas',
      sellerEmail: 'puertomontt@modaaustral.cl',
      closingId: 'close-d1-pmontt',
    },
    {
      id: 'sale-d1-p2',
      date: d1,
      time: '17:45',
      branch: 'Puerto Montt',
      amount: 19000,
      paymentMethod: 'Transferencia',
      garmentSummary: 'Pack 3 x $10.000 + 9 prendas Todo a $1.000',
      sellerName: 'Valentina Rojas',
      sellerEmail: 'puertomontt@modaaustral.cl',
      closingId: 'close-d1-pmontt',
    },
    {
      id: 'sale-d2-l1',
      date: d2,
      time: '17:20',
      branch: 'Lenca',
      amount: 64000,
      paymentMethod: 'Efectivo',
      garmentSummary: 'Jornada ofertas Todo a $1.000 y 3 x $10.000 Lenca',
      sellerName: 'Camila Soto',
      sellerEmail: 'vendedora@modaaustral.cl',
      closingId: 'close-d2-lenca',
    },
    {
      id: 'sale-d2-p1',
      date: d2,
      time: '18:10',
      branch: 'Puerto Montt',
      amount: 72000,
      paymentMethod: 'Transferencia',
      garmentSummary: 'Jornada ofertas 3 x $10.000 sede Puerto Montt',
      sellerName: 'Valentina Rojas',
      sellerEmail: 'puertomontt@modaaustral.cl',
      closingId: 'close-d2-pmontt',
    },
    {
      id: 'sale-d4-l1',
      date: d4,
      time: '16:00',
      branch: 'Lenca',
      amount: 85000,
      paymentMethod: 'Tarjeta',
      garmentSummary: 'Ventas fin de semana Carretera Austral Lenca',
      sellerName: 'Camila Soto',
      sellerEmail: 'vendedora@modaaustral.cl',
      closingId: 'close-d4-lenca',
    },
    {
      id: 'sale-d7-p1',
      date: d7,
      time: '19:00',
      branch: 'Puerto Montt',
      amount: 96000,
      paymentMethod: 'Tarjeta',
      garmentSummary: 'Ventas acumuladas semana centro Puerto Montt',
      sellerName: 'Valentina Rojas',
      sellerEmail: 'puertomontt@modaaustral.cl',
      closingId: 'close-d7-pmontt',
    },
  ];

  const closings: CashClosingRecord[] = [
    {
      id: 'close-d1-lenca',
      date: d1,
      closedAt: '19:05',
      branch: 'Lenca',
      closedBy: 'Camila Soto',
      sellerEmail: 'vendedora@modaaustral.cl',
      cashTotal: 14000,
      transferTotal: 0,
      cardTotal: 30000,
      totalAmount: 44000,
      salesCount: 2,
      notes: 'Caja cuadrada sin diferencias. Alta salida de perchero Todo a $1.000.',
    },
    {
      id: 'close-d1-pmontt',
      date: d1,
      closedAt: '19:35',
      branch: 'Puerto Montt',
      closedBy: 'Valentina Rojas',
      sellerEmail: 'puertomontt@modaaustral.cl',
      cashTotal: 0,
      transferTotal: 19000,
      cardTotal: 25000,
      totalAmount: 44000,
      salesCount: 2,
      notes: 'Cierre conforme. Muy buena rotación de 3 prendas por $10.000.',
    },
    {
      id: 'close-d2-lenca',
      date: d2,
      closedAt: '19:00',
      branch: 'Lenca',
      closedBy: 'Camila Soto',
      sellerEmail: 'vendedora@modaaustral.cl',
      cashTotal: 64000,
      transferTotal: 0,
      cardTotal: 0,
      totalAmount: 64000,
      salesCount: 1,
      notes: 'Arqueo en efectivo verificado.',
    },
    {
      id: 'close-d2-pmontt',
      date: d2,
      closedAt: '19:25',
      branch: 'Puerto Montt',
      closedBy: 'Valentina Rojas',
      sellerEmail: 'puertomontt@modaaustral.cl',
      cashTotal: 0,
      transferTotal: 72000,
      cardTotal: 0,
      totalAmount: 72000,
      salesCount: 1,
      notes: 'Transferencias conciliadas con cuenta principal.',
    },
  ];

  const inquiries: PhotoInquiry[] = [
    {
      id: 'inq-101',
      createdAt: `${today}T10:15:00`,
      dateLabel: `Hoy · 10:15`,
      customerName: 'Carolina Muñoz',
      customerEmail: 'cliente1@gmail.com',
      customerPhone: '+56 9 8234 1190',
      branch: 'Puerto Montt',
      size: 'M / 38',
      description:
        'Busco un jeans o pantalón de mezclilla en lavado azul clásico parecido a los de esta foto.',
      imageUrl: '/images/drive/espacio-denim-mezclilla.jpg',
      status: 'pendiente',
    },
    {
      id: 'inq-100',
      createdAt: `${d1}T16:40:00`,
      dateLabel: `Ayer · 16:40`,
      customerName: 'Carolina Muñoz',
      customerEmail: 'cliente1@gmail.com',
      customerPhone: '+56 9 8234 1190',
      branch: 'Lenca',
      size: 'M / Holgada',
      description:
        '¿Tienen blusas o chalecos livianos en tonos pastel o salvia dentro de las ofertas de la semana?',
      imageUrl: '/images/drive/oferta-todo-mil.jpg',
      status: 'disponible',
      replyMessage:
        '¡Hola Carolina! Sí, en Sede Lenca tenemos blusas y tejidos livianos talla M/L disponibles en perchero promocional.',
      repliedBy: 'Camila Soto · Sede Lenca',
      repliedAt: 'Ayer · 17:12',
    },
  ];

  const banners: OfferBanner[] = [
    {
      id: 'bnr-mil',
      badge: 'Oferta Permanente · Lenca y Puerto Montt',
      title: 'Todo a $1.000',
      subtitle:
        'Percheros especiales seleccionados con prendas de temporada a solo mil pesos cada una. Calidad y reutilización al alcance de todas las familias.',
      branchScope: 'Ambas Sedes',
      imageUrl: '/images/drive/oferta-todo-mil.jpg',
      active: true,
      validUntil: 'Hasta agotar stock semanal',
    },
    {
      id: 'bnr-3x10',
      badge: 'Combina y Ahorra · Ambas Sedes',
      title: '3 Prendas por $10.000',
      subtitle:
        'Elige y combina 3 prendas seleccionadas de vestuario en Sede Lenca o Sede Puerto Montt pagando solo diez mil pesos por el pack.',
      branchScope: 'Ambas Sedes',
      imageUrl: '/images/drive/oferta-tres-por-diez.jpg',
      active: true,
      validUntil: 'Disponible en ambas sucursales',
    },
  ];

  const siteConfig: SiteHeadlineConfig = {
    topAnnouncement:
      'Ofertas activas: Percheros Todo a $1.000 y 3 Prendas por $10.000 en Sede Lenca y Sede Puerto Montt',
    heroTagline: 'Moda circular cercana en Lenca y Puerto Montt',
    heroSubtext:
      'Vestuario seleccionado con segunda vida, precios justos y atención directa en nuestras dos sucursales del sur.',
  };

  return { sales, closings, inquiries, banners, siteConfig };
}

export function loadPlatformState(): PlatformState {
  try {
    // Limpia versiones antiguas de caché del navegador para que todos vean las fotos HD actuales
    localStorage.removeItem('moda_austral_botanico_v1');
    localStorage.removeItem('moda_austral_botanico_v2');
    localStorage.removeItem('moda_austral_botanico_v3');

    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seed = buildInitialSeedState();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw) as PlatformState;
    const isCurrentAsset = (url: string) =>
      url.startsWith('/images/drive/') || url.startsWith('data:image/');
    const hasOutdatedAsset =
      parsed.banners?.some((b) => !isCurrentAsset(b.imageUrl)) ||
      parsed.inquiries?.some((i) => !isCurrentAsset(i.imageUrl));

    if (hasOutdatedAsset) {
      const freshSeed = buildInitialSeedState();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(freshSeed));
      return freshSeed;
    }

    return parsed;
  } catch {
    return buildInitialSeedState();
  }
}

export function savePlatformState(state: PlatformState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadActiveUser(): UserAccount | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const email = raw.trim().toLowerCase();
    return findAccountByEmail(email) ?? null;
  } catch {
    return null;
  }
}

export function saveActiveUser(user: UserAccount | null): void {
  try {
    if (!user) {
      localStorage.removeItem(SESSION_KEY);
    } else {
      localStorage.setItem(SESSION_KEY, user.email);
    }
  } catch {
    // Ignore
  }
}

export function findAccountByEmail(emailInput: string): UserAccount | undefined {
  const normalized = emailInput.trim().toLowerCase();
  return DEMO_ACCOUNTS.find(
    (acc) =>
      acc.email.toLowerCase() === normalized ||
      acc.aliases?.some((alias) => alias.toLowerCase() === normalized)
  );
}

export function compressUploadedImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('No se pudo leer la imagen seleccionada.'));
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const img = new Image();
      img.onerror = () => resolve(dataUrl);
      img.onload = () => {
        const maxDim = 760;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export function createSaleEntry(params: {
  branch: BranchId;
  amount: number;
  paymentMethod: PaymentMethod;
  garmentSummary: string;
  sellerName: string;
  sellerEmail: string;
}): SaleRecord {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return {
    id: `sale-${Date.now()}`,
    date: getTodayIsoDate(),
    time: `${hh}:${mm}`,
    branch: params.branch,
    amount: Math.round(params.amount),
    paymentMethod: params.paymentMethod,
    garmentSummary: params.garmentSummary.trim(),
    sellerName: params.sellerName,
    sellerEmail: params.sellerEmail,
  };
}

export function buildCashClosing(params: {
  branch: BranchId;
  closedBy: string;
  sellerEmail: string;
  notes: string;
  unclosedTodaySales: SaleRecord[];
}): CashClosingRecord {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');

  let cashTotal = 0;
  let transferTotal = 0;
  let cardTotal = 0;
  for (const s of params.unclosedTodaySales) {
    if (s.paymentMethod === 'Efectivo') cashTotal += s.amount;
    else if (s.paymentMethod === 'Transferencia') transferTotal += s.amount;
    else cardTotal += s.amount;
  }

  return {
    id: `close-${Date.now()}`,
    date: getTodayIsoDate(),
    closedAt: `${hh}:${mm}`,
    branch: params.branch,
    closedBy: params.closedBy,
    sellerEmail: params.sellerEmail,
    cashTotal,
    transferTotal,
    cardTotal,
    totalAmount: cashTotal + transferTotal + cardTotal,
    salesCount: params.unclosedTodaySales.length,
    notes: params.notes.trim() || 'Cierre diario registrado conforme.',
  };
}

export function createPhotoInquiryEntry(params: {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  branch: BranchId;
  size: string;
  description: string;
  imageUrl: string;
}): PhotoInquiry {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return {
    id: `inq-${Date.now()}`,
    createdAt: now.toISOString(),
    dateLabel: `Hoy · ${hh}:${mm}`,
    customerName: params.customerName.trim(),
    customerEmail: params.customerEmail.trim().toLowerCase(),
    customerPhone: params.customerPhone.trim(),
    branch: params.branch,
    size: params.size.trim() || 'Por confirmar',
    description: params.description.trim(),
    imageUrl: params.imageUrl,
    status: 'pendiente',
  };
}

export function applyInquiryReply(
  inquiry: PhotoInquiry,
  status: InquiryStatus,
  replyMessage: string,
  repliedBy: string
): PhotoInquiry {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return {
    ...inquiry,
    status,
    replyMessage: replyMessage.trim(),
    repliedBy,
    repliedAt: `Hoy · ${hh}:${mm}`,
  };
}
