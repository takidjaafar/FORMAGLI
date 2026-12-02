import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { Language } from '../types/menu';

interface NavbarProps {
  lang: Language;
  cartCount: number;
  brandAr: string;
  brandFr: string;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  cartCount,
  brandAr,
  brandFr,
  onOpenCart,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#hero', label: lang === 'ar' ? 'الرئيسية' : 'Accueil' },
    { href: '#menu', label: lang === 'ar' ? 'المنيو' : 'Menu' },
    { href: '#combos', label: lang === 'ar' ? 'عروضنا' : 'Combos' },
    { href: '#location', label: lang === 'ar' ? 'الموقع وأوقات العمل' : 'Lieu & Horaires' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0F0F0F]/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 md:h-16 md:gap-8 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#hero"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-lg font-bold tracking-tight text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B014]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 32 32"
            fill="none"
            className="h-7 w-7 shrink-0 text-[#F5B014]"
          >
            <path
              d="M9.5 21.5H22.5V25C22.5 25.8284 21.8284 26.5 21 26.5H11C10.1716 26.5 9.5 25.8284 9.5 25V21.5Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M9.5 21.5C6.46243 21.5 4 19.0376 4 16C4 13.3895 5.8188 11.2036 8.26026 10.642C8.92614 7.42012 11.7782 5 15.2 5C17.4606 5 19.4748 6.05893 20.7723 7.70733C21.3183 7.57188 21.8901 7.5 22.4783 7.5C25.8039 7.5 28.5 10.1961 28.5 13.5217C28.5 16.3647 26.5305 18.7478 23.8824 19.3761C23.4375 20.6164 22.7166 21.5 22.5 21.5H9.5Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M13 17.5V21.5M16 16.5V21.5M19 17.5V21.5"
              stroke="#FFD15C"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
          <span>
            <span>{brandAr}</span>
            <span className="mx-1.5 text-white/30" aria-hidden="true">|</span>
            <span className="font-latin text-[#FFD15C]">{brandFr}</span>
          </span>
        </a>

        {/* Zone 2: Navigation Links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Navigation principale'}
          className="hidden items-center gap-7 md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#E0E0E0] underline-offset-8 transition-colors duration-150 hover:text-[#FFD15C] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B014]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA (+ Mobile Drawer Toggle) */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={lang === 'ar' ? 'اطلب الآن - فتح السلة' : 'Commander - ouvrir le panier'}
            className="gold-glow-btn inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#F5B014] px-3 py-2 text-xs font-bold text-[#0F0F0F] transition-transform duration-150 hover:bg-[#FFD15C] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD15C] sm:px-4 sm:text-sm"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{lang === 'ar' ? 'اطلب الآن' : 'Commander'}</span>
            {cartCount > 0 && (
              <span
                data-testid="navbar-cart-count"
                className="font-mono-nums inline-flex h-5 min-w-5 items-center justify-center rounded bg-[#0F0F0F] px-1.5 text-xs font-bold text-[#FFD15C]"
              >
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen
                ? lang === 'ar'
                  ? 'إغلاق القائمة'
                  : 'Fermer le menu'
                : lang === 'ar'
                  ? 'فتح القائمة'
                  : 'Ouvrir le menu'
            }
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:border-[#F5B014]/60 hover:text-[#FFD15C] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Sheet */}
      {mobileMenuOpen && (
        <nav
          aria-label={lang === 'ar' ? 'قائمة الهاتف' : 'Menu mobile'}
          className="border-t border-white/10 bg-[#141414] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-[#E0E0E0] transition-colors hover:bg-white/5 hover:text-[#FFD15C]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
