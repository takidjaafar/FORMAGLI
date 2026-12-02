import { lazy, Suspense, useEffect, useState } from 'react';
import { CombosSection } from './components/CombosSection';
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
import { CartItem, Language, MenuCategory, MenuItem } from './types/menu';

const CartDrawer = lazy(() =>
  import('./components/CartDrawer').then((m) => ({ default: m.CartDrawer }))
);
import {
  addToCart,
  calculateCartTotals,
  removeFromCart,
  updateCartNote,
  updateCartQuantity,
} from './utils/orderLogic';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const nextDir = lang === 'ar' ? 'rtl' : 'ltr';
    if (document.documentElement.lang !== lang) {
      document.documentElement.lang = lang;
    }
    if (document.documentElement.dir !== nextDir) {
      document.documentElement.dir = nextDir;
    }
    const nextTitle =
      lang === 'ar'
        ? 'Fromageli | فرمجلي - كسرة محشية في باب الزوار'
        : 'Fromageli | فرمجلي - Kesra Farcie à Bab Ezzouar';
    if (document.title !== nextTitle) {
      document.title = nextTitle;
    }
  }, [lang]);

  const totals = calculateCartTotals(cart, 'delivery');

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
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main>
        <Hero
          lang={lang}
          onToggleLanguage={setLang}
          onOpenWhatsAppCart={() => setIsCartOpen(true)}
        />

        <MenuSection
          lang={lang}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          cart={cart}
          onAddToCart={handleAddToCart}
          onUpdateQuantity={handleUpdateQuantity}
        />

        <CombosSection
          lang={lang}
          onAddToCart={(combo) => {
            handleAddToCart(combo);
            setIsCartOpen(true);
          }}
        />

        <WhyFromageli lang={lang} />

        <ReviewsSection lang={lang} />

        <HowToOrderSection lang={lang} />

        <LocationSection lang={lang} />
      </main>

      <Footer lang={lang} onToggleLanguage={setLang} />

      <FloatingWhatsApp lang={lang} />

      <MobileBottomBar
        lang={lang}
        itemCount={totals.itemCount}
        subtotalDzd={totals.subtotalDzd}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {isCartOpen && (
        <Suspense fallback={null}>
          <CartDrawer
            isOpen={isCartOpen}
            lang={lang}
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
