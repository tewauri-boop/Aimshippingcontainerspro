import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { PageRoute } from '../types';
import { linkProps } from '../utils/routes';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export function Header({ currentRoute, onNavigate, cartCount, onOpenCart }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const primaryLinks: { label: string; route: PageRoute; activeNames: string[] }[] = [
    { label: 'Shop', route: { name: 'shop' }, activeNames: ['shop', 'product'] },
    { label: 'Wholesale', route: { name: 'wholesale' }, activeNames: ['wholesale'] },
    { label: 'Finance', route: { name: 'finance' }, activeNames: ['finance'] },
    { label: 'Invoices', route: { name: 'invoices' }, activeNames: ['invoices'] },
    { label: 'Track Order', route: { name: 'track' }, activeNames: ['track'] },
    { label: 'Contact', route: { name: 'contact' }, activeNames: ['contact'] },
  ];

  const secondaryMobileLinks: { label: string; route: PageRoute }[] = [
    { label: 'About Us', route: { name: 'about' } },
    { label: 'Buying Guides', route: { name: 'blog' } },
    { label: 'FAQ', route: { name: 'faq' } },
    { label: 'Shipping & Refund Policy', route: { name: 'shipping-returns' } },
  ];

  const handleNav = (route: PageRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0B0F17]/95 backdrop-blur-md border-b border-[#D4AF37]/30 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.75)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          {...linkProps({ name: 'home' }, () => handleNav({ name: 'home' }))}
          className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] rounded-sm group"
        >
          <svg
            width="32"
            height="24"
            viewBox="0 0 32 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0 transition-transform duration-200 group-hover:scale-105"
          >
            <rect
              x="1"
              y="1"
              width="30"
              height="22"
              rx="3"
              fill="#121A26"
              stroke="#D4AF37"
              strokeWidth="1.5"
            />
            <path d="M8 5v14M13.3 5v14M18.6 5v14M24 5v14" stroke="#F0D78C" strokeWidth="1.5" />
          </svg>
          <span className="font-display font-extrabold text-sm sm:text-base tracking-wide text-white whitespace-nowrap shrink-0">
            AIM <span className="text-gold-gradient font-bold">Shipping Containers</span>
          </span>
        </a>

        {/* Zone 2: Single-line navigation links with champagne gold active underlines */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {primaryLinks.map((item) => {
            const isActive = item.activeNames.includes(currentRoute.name);
            return (
              <a
                key={item.label}
                {...linkProps(item.route, () => handleNav(item.route))}
                className={`text-xs xl:text-sm font-bold tracking-wide whitespace-nowrap shrink-0 py-1.5 border-b transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                  isActive
                    ? 'border-[#D4AF37] text-[#F0D78C]'
                    : 'border-transparent text-slate-300 hover:text-white hover:border-[#D4AF37]/50'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="btn-gold-shimmer inline-flex items-center gap-2 px-3 sm:px-4 py-2 text-xs sm:text-sm font-bold rounded-md whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0D78C]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">Quote Bag</span>
            <span className="font-mono tabular-nums">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#D4AF37]/30 text-[#F0D78C] hover:bg-white/10 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#D4AF37]/20 bg-[#0B0F17] px-4 py-4 space-y-1">
          {[...primaryLinks, ...secondaryMobileLinks].map((item) => (
            <a
              key={item.label}
              {...linkProps(item.route, () => handleNav(item.route))}
              className="w-full text-left px-3 py-2.5 text-sm font-bold text-slate-200 hover:bg-white/10 hover:text-[#F0D78C] rounded-md transition-colors min-h-[44px]"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
