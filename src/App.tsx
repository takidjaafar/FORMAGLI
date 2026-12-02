import { lazy, Suspense, useEffect, useState } from 'react';
import { CombosSection } from './components/CombosSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HowToOrderSection } from './components/HowToOrderSection';
import { LocationSection } from './components/LocationSection';
import { MenuSection } from './components/MenuSection';
import { MobileBottomBar } from './components/MobileBottomBar';
import { Navbar } from './components/Navbar';
import { ReviewsSection } from './components/ReviewsSection';
import { WhyFromageli } from './components/WhyFromageli';
import { subscribeToSiteConfig } from './services/siteConfigService';
import { CartItem, Language, MenuCategory, MenuItem, SiteConfig } from './types/menu';
import {
  addToCart,
  calculateCartTotals,
  removeFromCart,
  updateCartNote,
  updateCartQuantity,
} from './utils/orderLogic';
import { getDefaultSiteConfig } from './utils/siteConfigLogic';

const CartDrawer = lazy(() =>
  import('./components/CartDrawer').then((m) => ({ default: m.CartDrawer }))
);

const AdminDashboard = lazy(() =>
  import('./components/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);

function AppContent() {
  const [lang, setLang] = useState<Language>('ar');
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(() => getDefaultSiteConfig());
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(
    () => typeof window !== 'undefined' && window.location.hash === '#admin'
  );

  useEffect(() => {
    const onHashChange = () => {
      setIsAdminRoute(window.location.hash === '#admin');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeToSiteConfig(
      (nextConfig) => setSiteConfig(nextConfig),
      () => {
        // Keep defaults silently if Firestore read encounters transient network delay
      }
    );
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const nextDir = lang === 'ar' ? 'rtl' : 'ltr';
    if (document.documentElement.lang !== lang) {
      document.documentElement.lang = lang;
    }
    if (document.documentElement.dir !== nextDir) {
      document.documentElement.dir = nextDir;
    }
    const nextTitle = isAdminRoute
      ? lang === 'ar'
        ? `${siteConfig.brandFr} | لوحة الإدارة`
        : `${siteConfig.brandFr} | Administration`
      : lang === 'ar'
        ? `${siteConfig.brandFr} | ${siteConfig.brandAr} - كسرة محشية في باب الزوار`
        : `${siteConfig.brandFr} | ${siteConfig.brandAr} - Kesra Farcie à Bab Ezzouar`;
    if (document.title !== nextTitle) {
      document.title = nextTitle;
    }
  }, [lang, isAdminRoute, siteConfig.brandAr, siteConfig.brandFr]);

  const openAdminPortal = () => {
    window.location.hash = '#admin';
    setIsAdminRoute(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const exitAdminPortal = () => {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    setIsAdminRoute(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  if (isAdminRoute) {
    return (
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-[#0F0F0F] text-sm font-bold text-[#FFD15C]">
            {lang === 'ar' ? 'جاري تحميل لوحة الإدارة...' : 'Chargement de l’administration...'}
          </div>
        }
      >
        <AdminDashboard
          lang={lang}
          siteConfig={siteConfig}
          onExitAdmin={exitAdminPortal}
        />
      </Suspense>
    );
  }

  const totals = calculateCartTotals(cart, 'delivery', siteConfig.delivery);

  const handleAddToCart = (item: MenuItem) => {
    setCart((prev) => addToCart(prev, item));
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setCart((prev) => updateCartQuantity(prev, itemId, delta));
  };

  const handleUpdateNote = (itemId: string, note: string) => {
    setCart((prev) => updateCartNote(prev, itemId, note));
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prev) => removeFromCart(prev, itemId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <div className="bg-dark-marble min-h-screen text-white">
      <Navbar
        lang={lang}
        cartCount={totals.itemCount}
        brandAr={siteConfig.brandAr}
        brandFr={siteConfig.brandFr}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main>
        <Hero
          lang={lang}
          siteConfig={siteConfig}
          onToggleLanguage={setLang}
          onOpenWhatsAppCart={() => setIsCartOpen(true)}
        />

        <MenuSection
          lang={lang}
          menuItems={siteConfig.menuItems}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          cart={cart}
          onAddToCart={handleAddToCart}
          onUpdateQuantity={handleUpdateQuantity}
        />

        <CombosSection
          lang={lang}
          comboOffers={siteConfig.comboOffers}
          onAddToCart={(combo) => {
            handleAddToCart(combo);
            setIsCartOpen(true);
          }}
        />

        <WhyFromageli lang={lang} />

        <ReviewsSection
          lang={lang}
          reviews={siteConfig.reviews}
          googleReviewsUrl={siteConfig.googleReviewsUrl}
        />

        <HowToOrderSection lang={lang} />

        <LocationSection lang={lang} siteConfig={siteConfig} />
      </main>

      <Footer
        lang={lang}
        siteConfig={siteConfig}
        onToggleLanguage={setLang}
        onOpenAdmin={openAdminPortal}
      />

      <FloatingWhatsApp
        lang={lang}
        whatsappNumber={siteConfig.whatsappNumber}
        brandAr={siteConfig.brandAr}
        brandFr={siteConfig.brandFr}
      />

      <MobileBottomBar
        lang={lang}
        whatsappNumber={siteConfig.whatsappNumber}
        itemCount={totals.itemCount}
        subtotalDzd={totals.subtotalDzd}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {isCartOpen && (
        <Suspense fallback={null}>
          <CartDrawer
            isOpen={isCartOpen}
            lang={lang}
            siteConfig={siteConfig}
            cart={cart}
            onClose={() => setIsCartOpen(false)}
            onAddToCart={handleAddToCart}
            onUpdateQuantity={handleUpdateQuantity}
            onUpdateNote={handleUpdateNote}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
          />
        </Suspense>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
