export type BranchId = 'Lenca' | 'Puerto Montt';

export type UserRole = 'owner' | 'seller' | 'customer';

export type PaymentMethod = 'Efectivo' | 'Transferencia' | 'Tarjeta';

export type InquiryStatus = 'pendiente' | 'disponible' | 'sin_stock';

export interface UserAccount {
  id: string;
  email: string;
  aliases?: string[];
  passwordHint: string;
  name: string;
  role: UserRole;
  roleLabel: string;
  branch?: BranchId;
  phone?: string;
}

export interface SaleRecord {
  id: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  branch: BranchId;
  amount: number; // CLP
  paymentMethod: PaymentMethod;
  garmentSummary: string;
  sellerName: string;
  sellerEmail: string;
  closingId?: string;
}

export interface CashClosingRecord {
  id: string;
  date: string; // YYYY-MM-DD
  closedAt: string; // HH:mm
  branch: BranchId;
  closedBy: string;
  sellerEmail: string;
  cashTotal: number;
  transferTotal: number;
  cardTotal: number;
  totalAmount: number;
  salesCount: number;
  notes: string;
}

export interface PhotoInquiry {
  id: string;
  createdAt: string; // ISO or readable date
  dateLabel: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  branch: BranchId;
  size: string;
  description: string;
  imageUrl: string;
  status: InquiryStatus;
  replyMessage?: string;
  repliedBy?: string;
  repliedAt?: string;
}

export interface OfferBanner {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  branchScope: 'Ambas Sedes' | BranchId;
  imageUrl: string;
  active: boolean;
  validUntil: string;
}

export interface SiteHeadlineConfig {
  topAnnouncement: string;
  heroTagline: string;
  heroSubtext: string;
}

export interface BranchDetail {
  id: BranchId;
  name: string;
  badge: string;
  sector: string;
  address: string;
  schedule: string;
  reference: string;
  specialties: string;
  mapUrl: string;
  mapEmbedUrl: string;
}

export interface PlatformState {
  sales: SaleRecord[];
  closings: CashClosingRecord[];
  inquiries: PhotoInquiry[];
  banners: OfferBanner[];
  siteConfig: SiteHeadlineConfig;
}
