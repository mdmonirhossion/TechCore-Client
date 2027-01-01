"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter as useNextRouter } from 'next/navigation';
import MobileCategoryMenu from '@/components/MobileCategoryMenu';
import DesktopCategoryNav from '@/components/DesktopCategoryNav';
import { useShop } from '@/context/ShopContext';
import { searchProducts } from '@/lib/api';
import { useTranslations } from 'next-intl';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import {
  Cpu,
  Search,
  Gift,
  Zap,
  User,
  Wrench,
  ShoppingCart,
  Heart,
  Scale,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Laptop,
  Monitor,
  HardDrive,
  Headphones,
  Wifi,
  ShieldCheck,
  Server,
  Database,
  MemoryStick,
  Box,
  Sun,
  Moon
} from 'lucide-react';
import Image from 'next/image';

export default function Navbar({ categoryTree = [] }) {
  const router = useNextRouter();
  const t = useTranslations('Navigation');
  const { cart, wishlist, compareItems, user, theme, toggleTheme } = useShop();

  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const mountTimer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(mountTimer);
  }, []);

  // Debounced search logic
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!searchQuery.trim() || searchQuery.trim().length < 2) {
        setSuggestions([]);
        setShowSuggestions(false);
        return;
      }

      setIsSearching(true);
      searchProducts(searchQuery.trim())
        .then(list => {
          setSuggestions(Array.isArray(list) ? list.slice(0, 5) : []);
          setShowSuggestions(true);
        })
        .catch(() => {
          setSuggestions([]);
        })
        .finally(() => {
          setIsSearching(false);
        });
    }, 250);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowSuggestions(false);
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const cartCount = mounted ? cart.reduce((s, i) => s + i.quantity, 0) : 0;
  const wishlistCount = mounted ? wishlist.length : 0;
  const compareCount = mounted ? compareItems.length : 0;

  return (
    <header suppressHydrationWarning className="w-full z-50 sticky top-0 bg-white shadow-sm border-b border-slate-200">
      
      {/* MONARCH IT ROYAL BLUE TOP HEADER (~74px height) */}
      <div suppressHydrationWarning className="bg-gradient-to-r from-[#0f2bb0] via-[#1337b8] to-[#0e2482] text-white px-3 sm:px-4 lg:px-8 py-3 sm:py-3.5 min-h-[64px] sm:min-h-[74px]">
        <div suppressHydrationWarning className="max-w-[1320px] mx-auto flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Logo Section */}
        <div suppressHydrationWarning className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            className="lg:hidden text-white p-1.5 hover:bg-white/10 rounded-lg flex-shrink-0"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open Mobile Menu"
          >
            <Menu size={22} />
          </button>

          <Link href="/" className="flex items-center gap-2 group flex-shrink-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 bg-orange-600 rounded-lg flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
              <Cpu size={20} className="stroke-[2.5]" />
            </div>
            <div className="flex items-center text-lg sm:text-2xl font-black tracking-tight font-sans">
              <span className="text-white">TECH</span>
              <span className="text-orange-400">CORE</span>
            </div>
          </Link>
        </div>

        {/* 5. SEARCH BAR */}
        <div suppressHydrationWarning className="relative flex-1 min-w-0 max-w-2xl hidden lg:block">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              className="w-full bg-white text-slate-900 placeholder:text-slate-400 pl-4 pr-10 py-2.5 rounded-lg text-sm border-0 focus:ring-2 focus:ring-orange-500 focus:outline-none shadow-sm"
              placeholder={t('searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => searchQuery.length >= 2 && setShowSuggestions(true)}
            />
            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-orange-600 transition-colors">
              <Search size={18} />
            </button>
          </form>

          {/* Search Suggestions Dropdown */}
          {showSuggestions && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-slate-200 z-50 overflow-hidden text-slate-900">
              {isSearching ? (
                <div className="p-4 text-xs text-slate-500 text-center">Searching products...</div>
              ) : suggestions.length > 0 ? (
                <div>
                  <div className="bg-slate-50 px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                    Product Suggestions
                  </div>
                  {suggestions.map((item) => {
                    const itemImg = Array.isArray(item.images) && item.images.length > 0 ? item.images[0] : (item.image || '/placeholder.png');
                    return (
                      <div
                        key={item.id || item._id}
                        onClick={() => {
                          setShowSuggestions(false);
                          setSearchQuery('');
                          router.push(`/products/${item.slug || item.id || item._id}`);
                        }}
                        className="flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 cursor-pointer border-b border-slate-100 last:border-0 transition-colors"
                      >
                        <div className="w-10 h-10 relative bg-slate-100 rounded flex-shrink-0 overflow-hidden border">
                          <Image src={itemImg} alt={item.name} fill className="object-contain p-1" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-semibold text-slate-800 truncate">{item.name}</h4>
                          <div className="text-xs font-bold text-red-600 mt-0.5">
                            ৳{(item.discountPrice || item.price || 0).toLocaleString()}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-4 text-center text-xs text-slate-500">
                  No products found for &quot;{searchQuery}&quot;
                </div>
              )}
            </div>
          )}
        </div>

        {/* 6. HEADER ACTIONS */}
        <div suppressHydrationWarning className="flex items-center gap-1.5 sm:gap-3 lg:gap-5 flex-shrink-0">
          
          {/* Offers */}
          <Link href="/offers" className="hidden xl:flex items-center gap-2 text-slate-200 hover:text-white group">
            <div className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-orange-600 transition-colors">
              <Gift size={18} className="text-orange-500 group-hover:text-white" />
            </div>
            <div className="text-left text-xs">
              <span className="block font-bold text-white leading-tight">{t('offers')}</span>
              <span className="text-[10px] text-slate-400">{t('latestOffers')}</span>
            </div>
          </Link>

          {/* Happy Hour */}
          <Link href="/offers" className="hidden xl:flex items-center gap-2 text-slate-200 hover:text-white group">
            <div className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-amber-500 transition-colors">
              <Zap size={18} className="text-amber-400 group-hover:text-white" />
            </div>
            <div className="text-left text-xs">
              <span className="block font-bold text-white leading-tight">{t('happyHour')}</span>
              <span className="text-[10px] text-slate-400">{t('specialDeals')}</span>
            </div>
          </Link>

          {/* Account */}
          <Link href="/login" className="flex items-center gap-2 text-slate-200 hover:text-white group">
            <div className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
              <User size={18} className="text-slate-300 group-hover:text-white" />
            </div>
            <div className="text-left text-xs hidden sm:block lg:hidden xl:block">
              <span className="block font-bold text-white leading-tight">
                {mounted && user ? (user.name ? user.name.split(' ')[0] : 'User') : t('account')}
              </span>
              <span className="text-[10px] text-slate-400">
                {mounted && user ? t('myAccount') : t('registerOrLogin')}
              </span>
            </div>
          </Link>

          {/* Wishlist Icon */}
          <Link href="/wishlist" className="hidden md:flex relative p-2 text-slate-300 hover:text-orange-500 transition-colors" title={t('wishlist')}>
            <Heart size={22} />
            {wishlistCount > 0 && (
              <span className="absolute top-0 right-0 bg-orange-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Compare Icon */}
          <Link href="/compare" className="hidden md:flex relative p-2 text-slate-300 hover:text-blue-400 transition-colors" title={t('compare')}>
            <Scale size={22} />
            {compareCount > 0 && (
              <span className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {compareCount}
              </span>
            )}
          </Link>

          {/* Cart Icon */}
          <Link href="/cart" className="relative p-2 text-slate-300 hover:text-orange-500 transition-colors" title={t('cart')}>
            <ShoppingCart size={22} />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-orange-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Language Switcher */}
          <div className="hidden md:block">
            <LanguageSwitcher />
          </div>

          {/* Theme Toggle Button (Sun / Moon) */}
          <button
            onClick={toggleTheme}
            className="hidden md:flex w-9 h-9 rounded-full bg-slate-800 hover:bg-orange-600 items-center justify-center text-slate-200 hover:text-white transition-all shadow-md group"
            title={mounted && theme === 'dark' ? t('lightMode') : t('darkMode')}
            aria-label="Toggle Theme"
          >
            {mounted && theme === 'dark' ? (
              <Sun size={20} className="text-amber-400 group-hover:text-white transition-colors" />
            ) : (
              <Moon size={20} className="text-slate-200 group-hover:text-white transition-colors" />
            )}
          </button>

          {/* PC Builder Button */}
          <Link
            href="/pc-builder"
            className="hidden md:flex bg-[#2563eb] hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-lg items-center gap-2 shadow-md hover:shadow-blue-500/20 transition-all hover:scale-[1.02] active:scale-95"
          >
            <Wrench size={16} />
            <span className="hidden sm:inline">{t('pcBuilder')}</span>
          </Link>

        </div>
      </div>
    </div>

      {/* Mobile & Tablet Search Bar */}
      <div className="p-3 bg-[#0f2bb0] border-t border-blue-900 lg:hidden">
        <form onSubmit={handleSearchSubmit} className="relative">
          <input
            type="text"
            className="w-full bg-white text-slate-900 placeholder:text-slate-400 pl-4 pr-10 py-2 rounded-md text-xs"
            placeholder="Search RTX 4060, Ryzen 7..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
            <Search size={16} />
          </button>
        </form>
      </div>

      {/* 7. DESKTOP CASCADING CATEGORY NAVIGATION */}
      <DesktopCategoryNav tree={categoryTree} />

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}></div>
          <div className="relative bg-white dark:bg-slate-900 w-4/5 max-w-sm h-full shadow-2xl p-6 flex flex-col overflow-y-auto z-10 text-slate-900 dark:text-slate-100">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 mb-4">
              <div className="flex items-center gap-2 font-black text-xl">
                <span className="text-slate-900 dark:text-white">TECH</span>
                <span className="text-orange-600">CORE</span>
              </div>
              <button onClick={() => setMobileMenuOpen(false)} className="p-1 rounded text-slate-500 hover:text-slate-900 dark:hover:text-white">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-3 flex-1">
              {/* Theme Toggle in Mobile Drawer */}
              <button
                onClick={toggleTheme}
                className="w-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-bold px-4 py-2.5 rounded-lg flex items-center justify-between transition-colors border border-slate-200 dark:border-slate-700"
              >
                <span className="flex items-center gap-2">
                  {mounted && theme === 'dark' ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-slate-600" />}
                  <span>{mounted && theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
                </span>
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">{mounted ? theme : ''}</span>
              </button>

              {/* Language Switcher in Mobile Drawer */}
              <div className="flex items-center justify-between p-2 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{t('switchLanguage')}</span>
                <LanguageSwitcher />
              </div>

              <Link href="/pc-builder" onClick={() => setMobileMenuOpen(false)} className="bg-blue-600 text-white font-bold px-4 py-2.5 rounded-lg flex items-center gap-2">
                <Wrench size={16} /> {t('pcBuilder')}
              </Link>

              {/* Wishlist & Compare in Mobile Drawer */}
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white text-xs font-bold px-3 py-2.5 rounded-lg flex items-center justify-between border border-slate-200 dark:border-slate-700"
                >
                  <span className="flex items-center gap-1.5">
                    <Heart size={15} className="text-orange-500" />
                    <span>{t('wishlist')}</span>
                  </span>
                  {wishlistCount > 0 && (
                    <span className="bg-orange-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      {wishlistCount}
                    </span>
                  )}
                </Link>
                <Link
                  href="/compare"
                  onClick={() => setMobileMenuOpen(false)}
                  className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white text-xs font-bold px-3 py-2.5 rounded-lg flex items-center justify-between border border-slate-200 dark:border-slate-700"
                >
                  <span className="flex items-center gap-1.5">
                    <Scale size={15} className="text-blue-500" />
                    <span>{t('compare')}</span>
                  </span>
                  {compareCount > 0 && (
                    <span className="bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      {compareCount}
                    </span>
                  )}
                </Link>
              </div>

              <div className="font-bold text-xs uppercase tracking-wider text-slate-400 pt-3">Categories</div>
              <MobileCategoryMenu
                tree={categoryTree}
                onNavigate={() => setMobileMenuOpen(false)}
                isOpen={mobileMenuOpen}
              />
            </div>
          </div>
        </div>
      )}

    </header>
  );
}

