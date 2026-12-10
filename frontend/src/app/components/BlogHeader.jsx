
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Search, Menu, X } from 'lucide-react';

import MenuBar from './MenuBar';
import EnquiryModal from './enquiry-Modal/EnquiryModal';

export default function BlogHeader() {
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  
  // Search Overlay State
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Handle header scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Handle ESC key press to close search overlay (Peeche ka scroll ab lock nahi hoga)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };
    if (isSearchOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isSearchOpen]);

  // Handle Search Submission
  
const handleSearchSubmit = (e) => {
  e.preventDefault();

  const query = searchQuery.trim();

  if (!query) return;

  setIsSearchOpen(false);

  router.push(`/blog/?s=${encodeURIComponent(query)}`);
};


  return (
    <>
      {/* HEADER */}
      <header
        className={`fixed inset-x-0 top-0 z-40 flex min-h-[76px] items-center justify-between gap-2 px-3 py-3 transition-all duration-300 sm:min-h-[88px] sm:px-6 sm:py-4 lg:px-12 ${
          isScrolled
            ? 'bg-[#fff8e0]/95 text-stone-900 shadow-[0_2px_10px_rgba(0,0,0,0.10)] backdrop-blur-md z-[55]'
            : 'bg-transparent text-white'
        }`}
      >
        {/* LOGO */}
        <div className="flex min-w-0 flex-1 items-center pl-0 sm:pl-2 lg:pl-4 xl:pl-16">
          <Link
            href="/"
            aria-label="Pugdundee Safaris home"
            className="inline-flex min-w-0 items-center focus-visible:outline-none"
          >
            <img
              src="/denva.png"
              alt="Pugdundee Safaris Logo"
              className="h-[64px] w-auto max-w-[210px] object-contain sm:h-[54px] sm:max-w-[190px] lg:h-[60px] lg:max-w-none"
            />
          </Link>
        </div>

        {/* HEADER ACTIONS */}
        <div className="ml-auto flex shrink-0 items-center justify-end gap-2 sm:gap-3 lg:gap-4 xl:mr-16">
          {/* PLAN YOUR TRIP */}
          <button
            type="button"
            onClick={() => setIsEnquiryOpen(true)}
            className="hidden h-9 items-center justify-center rounded-full border-2 border-[#efd568] bg-[#a78700] px-3 text-[10px] font-normal uppercase leading-none tracking-[1px] text-white shadow-sm transition-colors duration-200 hover:bg-[#947700] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 md:inline-flex sm:h-[39px] sm:min-w-[190px] sm:px-5 sm:text-[12px] sm:tracking-[1.5px] lg:min-w-[228px] lg:px-8 lg:text-[15px] lg:tracking-[2px]"
          >
            <span>Plan Your Trip</span>
          </button>

          {/* SEARCH BUTTON */}
          <button
            type="button"
            aria-label="Search"
            onClick={() => setIsSearchOpen(true)}
            className={`inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg transition-colors hover:bg-[#947700]/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-700 sm:h-[42px] sm:w-[42px] ${
              isScrolled ? 'text-black' : 'text-white'
            }`}
          >
            <Search className="h-5 w-5" />
          </button>

          {/* MENU */}
          <button
            type="button"
            aria-label="Open menu"
            aria-controls="main-navigation-panel"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(true)}
            className="inline-flex h-[38px] w-[42px] shrink-0 cursor-pointer items-center justify-center rounded-sm bg-[#a78700] text-white transition-colors hover:bg-[#947700] focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-700 sm:h-[42px] sm:w-[46px]"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* FULLSCREEN SEARCH OVERLAY (Peeche content dikhega aur scroll bhi hoga) */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90  transition-all duration-300">
          
          {/* BACKGROUND GLOW SHINE */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.06)_0%,_rgba(0,0,0,0.9)_20%)] opacity-5" />

          {/* CLOSE BUTTON (Top Right) */}
          <button
  type="button"
  onClick={() => setIsSearchOpen(false)}
  aria-label="Close search"
  className="absolute top-[140px] right-[16%] z-10 p-2 text-white/70 transition-colors hover:text-white"
>
  <X className="h-5 w-5 sm:h-6 sm:w-6" />
</button>

          {/* SEARCH CONTENT CONTAINER */}
          <div className="relative z-10 w-full max-w-5xl px-6 text-center">
            {/* SUBTITLE */}
            <p className="mb-8 text-base font-light tracking-wide text-white/90 drop-shadow-md sm:text-xl lg:text-2xl">
              Start typing and press enter to search
            </p>

            {/* INPUT FORM WITH BOTTOM BORDER */}
            <form onSubmit={handleSearchSubmit} className="relative w-full">
            <input
  type="text"
  value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
  placeholder="Search..."
  autoFocus
  className="w-full border-b-[3px] border-white/70 bg-transparent py-4 pr-10 pl-1 text-xl font-light text-white placeholder-white/40 outline-none transition-all duration-300 sm:text-3xl"
/>

              {/* SEARCH ICON */}
              <button
                type="submit"
                aria-label="Submit Search"
                className="absolute right-1 top-1/2 -translate-y-1/2 text-white/70 transition-colors hover:text-white"
              >
                <Search className="h-6 w-6 sm:h-7 sm:w-7" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* NAVIGATION MENU */}
      <MenuBar
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />

      {/* ENQUIRY MODAL */}
      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
      />
    </>
  );
}