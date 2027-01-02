'use client';

import { Menu, Shield, ShoppingCart, User, X } from 'lucide-react';
import { useState } from 'react';
import { PageRoute } from '../types';
import { useFirebaseAuth } from './FirebaseProvider';
import { RouteLink } from './RouteLink';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export function Header({ currentRoute, onNavigate, cartCount, onOpenCart }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAdmin } = useFirebaseAuth();

  const primaryLinks: { label: string; route: PageRoute; activeNames: string[] }[] = [
    { label: 'Shop', route: { name: 'shop' }, activeNames: ['shop', 'product'] },
    { label: 'Wholesale', route: { name: 'wholesale' }, activeNames: ['wholesale'] },
    { label: 'Finance', route: { name: 'finance' }, activeNames: ['finance'] },
    { label: 'About', route: { name: 'about' }, activeNames: ['about'] },
    { label: 'Reviews', route: { name: 'reviews' }, activeNames: ['reviews'] },
    { label: 'FAQ', route: { name: 'faq' }, activeNames: ['faq'] },
    {
      label: 'Shipping & Returns',
      route: { name: 'shipping-returns' },
      activeNames: ['shipping-returns'],
    },
    { label: 'Contact', route: { name: 'contact' }, activeNames: ['contact'] },
  ];

  const secondaryMobileLinks: { label: string; route: PageRoute }[] = [
    { label: 'Account', route: { name: 'account' } },
    ...(isAdmin ? [{ label: 'Admin Dashboard', route: { name: 'admin' } as PageRoute }] : []),
    { label: 'Shopping Cart', route: { name: 'cart' } },
  ];

  const handleNav = (route: PageRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0f172a] border-b border-slate-800 shadow-md no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo & Wordmark */}
        <RouteLink
 route={{ name: 'home' }}
 onNavigate={() => handleNav({ name: 'home' })}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 rounded-sm group"
        >
          <img
            src="/src/assets/images/aim_logo_emblem_1798679295947.jpg"
            alt="AIM Shipping Containers emblem"
            width={36}
            height={36}
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-[4px] object-cover border border-slate-700 shrink-0"
          />
          <span className="font-sans font-black text-sm sm:text-base tracking-tight text-white whitespace-nowrap shrink-0">
            AIM <span className="text-[#ea580c]">Containers Pro</span>
          </span>
        </RouteLink>

        {/* Single-line Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-3 xl:gap-5">
          {primaryLinks.map((item) => {
            const isActive = item.activeNames.includes(currentRoute.name);
            return (
              <RouteLink
                key={item.label}
 route={item.route}
 onNavigate={() => handleNav(item.route)}
                className={`text-[12px] xl:text-sm font-bold whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
                  isActive
                    ? 'border-[#ea580c] text-white'
                    : 'border-transparent text-slate-300 hover:text-white hover:border-slate-500'
                }`}
              >
                {item.label}
              </RouteLink>
            );
          })}
          {isAdmin && (
            <RouteLink
 route={{ name: 'admin' }}
 onNavigate={() => handleNav({ name: 'admin' })}
              className={`inline-flex items-center gap-1.5 text-sm font-bold whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
                currentRoute.name === 'admin'
                  ? 'border-[#ea580c] text-[#ea580c]'
                  : 'border-transparent text-orange-300 hover:text-white'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              Admin
            </RouteLink>
          )}
        </nav>

        {/* Account + Cart Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <RouteLink
 route={{ name: 'account' }}
 onNavigate={() => handleNav({ name: 'account' })}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold text-slate-200 hover:text-white hover:bg-slate-800 whitespace-nowrap transition-colors"
          >
            <User className="w-4 h-4" />
            <span>{user ? 'Account' : 'Sign In'}</span>
          </RouteLink>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-extrabold rounded-lg bg-[#ea580c] hover:bg-[#c2410c] text-white whitespace-nowrap shrink-0 min-h-[40px] transition-colors shadow-sm"
          >
            <ShoppingCart className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Cart</span>
            <span className="font-mono tabular-nums bg-black/20 px-1.5 py-0.5 rounded text-[11px]">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-800"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-[#0f172a] px-4 py-3 space-y-1">
          {[...primaryLinks, ...secondaryMobileLinks].map((item) => (
            <RouteLink
              key={item.label}
 route={item.route}
 onNavigate={() => handleNav(item.route)}
              className="w-full text-left px-3 py-2.5 text-sm font-bold text-slate-200 hover:bg-slate-800 hover:text-white rounded-md min-h-[44px]"
            >
              {item.label}
            </RouteLink>
          ))}
        </div>
      )}
    </header>
  );
}
