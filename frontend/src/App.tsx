import { useEffect, useState } from 'react';
import type {
  BranchId,
  CashClosingRecord,
  InquiryStatus,
  OfferBanner,
  PaymentMethod,
  PhotoInquiry,
  PlatformState,
  SiteHeadlineConfig,
  UserAccount,
} from '@/types/platform';
import {
  applyInquiryReply,
  buildCashClosing,
  createPhotoInquiryEntry,
  createSaleEntry,
  findAccountByEmail,
  getTodayIsoDate,
  loadActiveUser,
  loadPlatformState,
  saveActiveUser,
  savePlatformState,
  STORE_SOCIALS,
} from '@/data/platformStore';
import { useScrollReveal, useWindowScrollMetrics } from '@/hooks/useScrollChoreography';
import { BotanicalHeader } from '@/components/layout/BotanicalHeader';
import { BotanicalHero } from '@/components/sections/BotanicalHero';
import { OffersShowcase } from '@/components/sections/OffersShowcase';
import { StoreSpacesGallery } from '@/components/sections/StoreSpacesGallery';
import { StoryScrollSection } from '@/components/sections/StoryScrollSection';
import { PhotoInquirySection } from '@/components/sections/PhotoInquirySection';
import { BranchesAndSocialSection } from '@/components/sections/BranchesAndSocialSection';
import { AuthRoleModal } from '@/components/portals/AuthRoleModal';
import { OwnerAdrianaDashboard } from '@/components/portals/OwnerAdrianaDashboard';
import { SellerBranchPanel } from '@/components/portals/SellerBranchPanel';
import { CustomerPortal } from '@/components/portals/CustomerPortal';

export function App() {
  const [platform, setPlatform] = useState<PlatformState>(() => loadPlatformState());
  const [activeUser, setActiveUser] = useState<UserAccount | null>(() => loadActiveUser());
  const [activeView, setActiveView] = useState<'public' | 'portal'>('public');
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // Estado de preselección al saltar a Consulta con Foto
  const [preferredInquiryBranch, setPreferredInquiryBranch] = useState<BranchId>('Lenca');
  const [prefilledTopic, setPrefilledTopic] = useState('');

  const { scrollY, isScrolled, docProgress } = useWindowScrollMetrics();
  useScrollReveal(`${activeView}-${platform.banners.length}`);

  useEffect(() => {
    savePlatformState(platform);
  }, [platform]);

  const handleLoginSelect = (user: UserAccount) => {
    setActiveUser(user);
    saveActiveUser(user);
    setAuthModalOpen(false);
    setActiveView('portal');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickRoleLogin = (email: string) => {
    const matched = findAccountByEmail(email);
    if (matched) {
      handleLoginSelect(matched);
    }
  };

  const handleLogout = () => {
    setActiveUser(null);
    saveActiveUser(null);
    setActiveView('public');
  };

  const handleRegisterSale = (params: {
    branch: BranchId;
    amount: number;
    paymentMethod: PaymentMethod;
    garmentSummary: string;
    sellerName: string;
    sellerEmail: string;
  }) => {
    const newSale = createSaleEntry(params);
    setPlatform((prev) => ({
      ...prev,
      sales: [newSale, ...prev.sales],
    }));
  };

  const handleCloseCashRegister = (params: {
    branch: BranchId;
    closedBy: string;
    sellerEmail: string;
    notes: string;
  }): CashClosingRecord | null => {
    const today = getTodayIsoDate();
    const unclosed = platform.sales.filter(
      (s) => s.branch === params.branch && s.date === today && !s.closingId
    );
    if (unclosed.length === 0) return null;

    const closing = buildCashClosing({
      ...params,
      unclosedTodaySales: unclosed,
    });
    const unclosedIds = new Set(unclosed.map((s) => s.id));

    setPlatform((prev) => ({
      ...prev,
      closings: [closing, ...prev.closings],
      sales: prev.sales.map((s) =>
        unclosedIds.has(s.id) ? { ...s, closingId: closing.id } : s
      ),
    }));

    return closing;
  };

  const handleSubmitPhotoInquiry = (params: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    branch: BranchId;
    size: string;
    description: string;
    imageUrl: string;
  }): PhotoInquiry => {
    const created = createPhotoInquiryEntry(params);
    setPlatform((prev) => ({
      ...prev,
      inquiries: [created, ...prev.inquiries],
    }));
    return created;
  };

  const handleReplyInquiry = (
    inquiryId: string,
    status: InquiryStatus,
    replyMessage: string,
    repliedBy: string
  ) => {
    setPlatform((prev) => ({
      ...prev,
      inquiries: prev.inquiries.map((inq) =>
        inq.id === inquiryId
          ? applyInquiryReply(inq, status, replyMessage, repliedBy)
          : inq
      ),
    }));
  };

  const handleSaveSiteConfig = (nextConfig: SiteHeadlineConfig) => {
    setPlatform((prev) => ({
      ...prev,
      siteConfig: nextConfig,
    }));
  };

  const handleAddBanner = (bannerData: Omit<OfferBanner, 'id'>) => {
    const created: OfferBanner = {
      ...bannerData,
      id: `bnr-${Date.now()}`,
    };
    setPlatform((prev) => ({
      ...prev,
      banners: [created, ...prev.banners],
    }));
  };

  const handleToggleBanner = (bannerId: string) => {
    setPlatform((prev) => ({
      ...prev,
      banners: prev.banners.map((b) =>
        b.id === bannerId ? { ...b, active: !b.active } : b
      ),
    }));
  };

  const handleDeleteBanner = (bannerId: string) => {
    setPlatform((prev) => ({
      ...prev,
      banners: prev.banners.filter((b) => b.id !== bannerId),
    }));
  };

  const jumpToPhotoInquiry = (branch: BranchId, topic = '') => {
    setPreferredInquiryBranch(branch);
    if (topic) setPrefilledTopic(topic);
    setActiveView('public');
    setTimeout(() => {
      document.getElementById('consulta-foto')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <div className="min-h-screen bg-[#E8E9E4] text-[#1E2616]">
      <BotanicalHeader
        isScrolled={isScrolled}
        docProgress={docProgress}
        topAnnouncement={platform.siteConfig.topAnnouncement}
        activeUser={activeUser}
        activeView={activeView}
        onSwitchView={setActiveView}
        onOpenAuthModal={() => setAuthModalOpen(true)}
        onLogout={handleLogout}
      />

      {activeView === 'portal' && activeUser ? (
        activeUser.role === 'owner' ? (
          <OwnerAdrianaDashboard
            user={activeUser}
            sales={platform.sales}
            closings={platform.closings}
            inquiries={platform.inquiries}
            banners={platform.banners}
            siteConfig={platform.siteConfig}
            onRegisterSale={handleRegisterSale}
            onSaveSiteConfig={handleSaveSiteConfig}
            onAddBanner={handleAddBanner}
            onToggleBanner={handleToggleBanner}
            onDeleteBanner={handleDeleteBanner}
            onReplyInquiry={handleReplyInquiry}
            onPreviewLiveSite={() => {
              setActiveView('public');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        ) : activeUser.role === 'seller' ? (
          <SellerBranchPanel
            user={activeUser}
            sales={platform.sales}
            closings={platform.closings}
            inquiries={platform.inquiries}
            onRegisterSale={handleRegisterSale}
            onCloseCashRegister={handleCloseCashRegister}
            onReplyInquiry={handleReplyInquiry}
          />
        ) : (
          <CustomerPortal
            user={activeUser}
            inquiries={platform.inquiries}
            banners={platform.banners}
            onGoToNewPhotoInquiry={() => jumpToPhotoInquiry('Lenca')}
          />
        )
      ) : (
        <main>
          <BotanicalHero
            scrollY={scrollY}
            heroTagline={platform.siteConfig.heroTagline}
            heroSubtext={platform.siteConfig.heroSubtext}
          />

          <OffersShowcase
            banners={platform.banners}
            onConsultBanner={(branch, title) => jumpToPhotoInquiry(branch, title)}
          />

          <StoreSpacesGallery
            onConsultCategory={(categoryTitle) => jumpToPhotoInquiry('Lenca', categoryTitle)}
          />

          <StoryScrollSection />

          <PhotoInquirySection
            preferredBranch={preferredInquiryBranch}
            prefilledTopic={prefilledTopic}
            activeUser={activeUser}
            onSubmitInquiry={handleSubmitPhotoInquiry}
            onOpenCustomerPortal={() => {
              setActiveView('portal');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />

          <BranchesAndSocialSection
            onSelectBranchForPhoto={(branch) => jumpToPhotoInquiry(branch)}
            onQuickRoleLogin={handleQuickRoleLogin}
          />
        </main>
      )}

      {/* Botón flotante de WhatsApp regulado por Ley de Fitts (min-h-48px, alto contraste) */}
      {activeView === 'public' && (
        <a
          href={`https://wa.me/${STORE_SOCIALS.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escribir por WhatsApp a Moda Austral"
          className="fixed right-5 bottom-5 z-40 inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-white/35 bg-[#171E10] px-5 py-3 text-sm font-medium text-white shadow-xl transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#3D4C26]"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#ADB293]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      )}

      <AuthRoleModal
        isOpen={authModalOpen}
        activeUser={activeUser}
        onClose={() => setAuthModalOpen(false)}
        onSelectUser={handleLoginSelect}
      />
    </div>
  );
}

export default App;
